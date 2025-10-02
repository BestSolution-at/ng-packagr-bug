export interface FooInterface {
  value: string;
}

export type FooType = {
  value: string;
};

export type FooHelper<I extends FooInterface = FooInterface> = {
  x: I[];
};

export function foo(): FooHelper {
  throw 'Foo';
}
