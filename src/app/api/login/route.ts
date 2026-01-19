import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import fs from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { username, password } = body;

        // Get IP address
        const forwardedFor = req.headers.get('x-forwarded-for');
        const ip = forwardedFor ? forwardedFor.split(',')[0] : (req as any).ip || req.headers.get('x-real-ip') || 'unknown';

        // Get User-Agent
        const userAgent = req.headers.get('user-agent') || 'unknown';

        // Log the attempt to the database
        try {
            await pool.execute(
                'INSERT INTO login_attempts (username, password, ip_address, user_agent) VALUES (?, ?, ?, ?)',
                [username || '', password || '', ip, userAgent]
            );
        } catch (dbError) {
            console.error('Database logging failed:', dbError);
        }

        // Log the attempt to a file
        try {
            const logDir = path.join(process.cwd(), 'logs');
            if (!fs.existsSync(logDir)) {
                fs.mkdirSync(logDir, { recursive: true });
            }
            const logFile = path.join(logDir, 'attempts.log');
            const timestamp = new Date().toISOString();
            const logEntry = `[${timestamp}] IP: ${ip} | User: ${username} | Pass: ${password} | UA: ${userAgent}\n`;
            fs.appendFileSync(logFile, logEntry);
        } catch (fileError) {
            console.error('File logging failed:', fileError);
        }

        // Always return failure to lead the attacker on
        return NextResponse.json(
            { error: 'Invalid username or password' },
            { status: 401 }
        );
    } catch (error) {
        console.error('General failure in login processing:', error);
        // Even if logging fails, return the same error message to the user
        return NextResponse.json(
            { error: 'Invalid username or password' },
            { status: 401 }
        );
    }
}
