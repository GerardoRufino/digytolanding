import { getPayload } from 'payload'
import config from '@payload-config'
import { NextRequest } from 'next/server'

export async function GET(req: NextRequest) {
    const payload = await getPayload({ config })

    try {
        const connection = (payload.db as any).connection
        const db = connection?.db ?? connection

        if (!db) {
            // Debug: show what's available on payload.db
            const keys = Object.keys(payload.db as any)
            return Response.json({ error: 'No DB connection', dbKeys: keys }, { status: 500 })
        }

        const result = await db
            .collection('noticias')
            .updateMany({ categoria: { $not: /^[a-f0-9]{24}$/i } }, { $unset: { categoria: '' } })

        return Response.json({
            success: true,
            modified: result.modifiedCount,
            message: `Listo. Se limpiaron ${result.modifiedCount} noticias con categorías legacy.`,
        })
    } catch (error: any) {
        return Response.json({ success: false, error: error.message }, { status: 500 })
    }
}
