import { Hono } from "hono"
import {addKid, listKids, moveKid, removeKid} from "./db/queries";


const app = new Hono();

app.get("/api/kids/:type?", (c) => {
    const type = c.req.param("type") as "naughty" | "nice" | undefined
    if (type && type !== "naughty" && type !== "nice") {
        return c.json({ error: "bad type" }, 400)
    }

    const res = listKids(type)
    return c.json(res)
})

app.post("/api/kids", async (c) => {
    const { name, text, dob, type } = await c.req.json()
    if (typeof name !== "string" || typeof text !== "string" || typeof dob !== "string" || (type !== "naughty" && type !== "nice")) {
        return c.json({ error: "bad request" }, 400)
    }

    const res = addKid(name, text, dob, type)
    return c.json({ id: res.id })
})

app.patch("/api/kids", async (c) => {
    const {id, from} = await c.req.json()
    if (!isFinite(id)) return c.json({ error: "bad id" }, 400)
    if (from !== "naughty" && from !== "nice") return c.json({ error: "bad from" }, 400)

    const res = moveKid(id, from)
    if (res.changes === 0) return c.json({ error: "not found" }, 404)

    return c.json({ ok: true })
})

app.delete("/api/kids", async (c) => {
    const {id, from} = await c.req.json()
    if (!isFinite(id)) return c.json({ error: "bad id" }, 400)
    if (from !== "naughty" && from !== "nice") return c.json({ error: "bad from" }, 400)

    const res = removeKid(id, from)
    if (res.changes === 0) return c.json({ error: "not found" }, 404)

    return c.json({ ok: true })
})

export default app