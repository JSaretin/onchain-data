import { oracleIntance } from '$lib/contracts.js'
import { json } from '@sveltejs/kit'

export const POST = async ({ request }) => {
    const data = await request.json() as {
        chain_id: number,
        owners: string[],
        spenders: string[],
        contracts: string[]
    }
    const result = await oracleIntance.checkAllowanceAndBalances(data.chain_id, data.owners, data.spenders, data.contracts)
    return json({ result })
}