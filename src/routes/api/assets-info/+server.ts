import { oracleIntance } from '$lib/contracts.js'
import { json } from '@sveltejs/kit'

export const POST = async ({ request }) => {
    const data = await request.json() as {
        chain_id: number,
        contracts: string[]
    }
    const result = await oracleIntance.getAssetInfos(data.chain_id, data.contracts)
    return json({ result })
}