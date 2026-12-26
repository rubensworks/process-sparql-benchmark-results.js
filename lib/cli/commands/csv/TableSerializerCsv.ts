import type * as fs from 'fs';
import { finished } from 'stream/promises';
import type { ITableSerializer } from './ITableSerializer';

export class TableSerializerCsv implements ITableSerializer {
  public constructor(
    public readonly os: fs.WriteStream,
  ) {}

  public writeHeader(columns: string[]): void {
    this.writeRow(columns);
  }

  public writeRow(columns: string[]): void {
    this.os.write(`${columns.join(';')}\n`);
  }

  public async close(): Promise<void> {
    this.os.end();
    await finished(this.os);
  }
}
