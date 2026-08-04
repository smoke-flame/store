export interface IHandler<T = any> {
  execute(payload: T): Promise<any>;
}
