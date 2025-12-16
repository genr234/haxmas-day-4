import { db } from "./index"
import {naughtyKids, niceKids} from "./schema"
import { eq } from "drizzle-orm"

export function listKids(type?: "naughty" | "nice") {
    switch (type) {
        case "naughty":
            return db.select().from(naughtyKids).all()
        case "nice":
            return db.select().from(niceKids).all()
        default:
            const naughty = db.select().from(naughtyKids).all()
            const nice = db.select().from(niceKids).all()
            return { naughty, nice }
    }
}

export function addKid(name: string, text: string, dob: string, type: "naughty" | "nice") {
    const table = type === "naughty" ? naughtyKids : niceKids
    const column = type === "naughty" ? "reason" : "gift"
    const createdAt = Math.floor(Date.now() / 1000)

    const res = db.insert(table).values({
        name,
        [column]: text,
        dob,
        createdAt
    }).run()

    return { id: res.lastInsertRowid }
}

export function moveKid(id: number, from: "naughty" | "nice") {
    const fromTable = from === "naughty" ? naughtyKids : niceKids
    const toTable = from === "naughty" ? niceKids : naughtyKids

    const res = db.select().from(fromTable).where(eq(fromTable.id, id)).get()
    if (!res) {
        return { changes: 0 }
    }

    const resDelete = db.delete(fromTable).where(eq(fromTable.id, id)).run()

    const columnFrom = from === "naughty" ? "reason" : "gift"
    const columnTo = from === "naughty" ? "gift" : "reason"

    const resInsert = db.insert(toTable).values({
        name: res.name,
        [columnTo]: (res as any)[columnFrom],
        dob: res.dob,
        createdAt: Math.floor(Date.now() / 1000)
    }).run()

    return { changes: res.changes }
}

export function removeKid(id: number, from: "naughty" | "nice") {
    const fromTable = from === "naughty" ? naughtyKids : niceKids

    const resDelete = db.delete(fromTable).where(eq(fromTable.id, id)).run()

    return { changes: resDelete.changes }
}