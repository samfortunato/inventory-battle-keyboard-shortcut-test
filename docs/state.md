# state

private state, public state

## private

anything for the functionality of the part, that you don't want to expose to outside consumers

## public

any public state that you want to be accessible

## example

```javascript
class Foo {
  static #state = {
    foo: 1,
    bar: 'baz',
  };

  static state = {
    qux: 'qux',
    quux: Cargo.garply(2),
  };
}
```
