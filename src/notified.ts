import fs from 'node:fs'
import { writeJsonAtomicSync } from '@book000/node-utils'

export class Notified {
  private static get filePath(): string {
    return process.env.NOTIFIED_FILE ?? 'data/notified.json'
  }

  private static read(): string[] {
    const filePath = Notified.filePath
    if (!fs.existsSync(filePath)) return []
    const value: unknown = JSON.parse(fs.readFileSync(filePath, 'utf8'))
    if (!Array.isArray(value)) {
      throw new TypeError(`Invalid notification state in ${filePath}`)
    }
    return value.map((item: unknown) => {
      if (typeof item !== 'string') {
        throw new TypeError(`Invalid notification state in ${filePath}`)
      }
      return item
    })
  }

  private static write(items: string[]): void {
    const filePath = Notified.filePath
    writeJsonAtomicSync(filePath, items)
  }

  public static isFirst(): boolean {
    if (!fs.existsSync(Notified.filePath)) return true
    Notified.read()
    return false
  }

  public static isNotified(at: string): boolean {
    return Notified.read().includes(at)
  }

  public static saveBaseline(items: string[]): void {
    Notified.write(items)
  }

  public static addNotified(at: string): void {
    const items = Notified.read()
    items.push(at)
    Notified.write(items)
  }
}
