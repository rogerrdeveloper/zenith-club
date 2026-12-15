import {getDb} from "../db";
import {revisions} from "../db/schema";
import {desc} from "drizzle-orm";
import {defaults} from "./club";
export async function readSettings(){
  try {
    const [r]=await getDb().select().from(revisions).orderBy(desc(revisions.id)).limit(1);
    return {...defaults,...(r ? JSON.parse(r.contents) : {})} as typeof defaults;
  } catch {
    return {...defaults};
  }
}
