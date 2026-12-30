const foo = "";

foo
type x = 1;
(1);

foo
type y = 1;
``;

foo
type z = 1;
`${123}`;

function bar<T>() {
    bar//
    <T>;
    (1);
}

foo
interface I {}
(1);

foo
declare enum E {}
(1);

foo
declare namespace N {}
(1);

foo
declare class C {}
(1);

foo
declare let x: number;
(1);

foo
declare function f()
(1);

function f3(): void {
    if (true)
        type foo = [];
        console.log('f3'); // <- not part of the if
}

// https://github.com/nodejs/amaro/issues/24#issuecomment-2260548354
foo as string/*trailing*/
(1);
foo satisfies string/*trailing*/
(1);
foo satisfies string/*trailing*/
[0];

// No ASI:
foo satisfies string/*trailing*/
+ "";

// More statement types and positions:
let car = 1 as number/*trailing*/
(1);

class ASI {
    f = 1 as number/*trailing*/
    ["method"]() {
        let v = 1 as number/*trailing*/
        (1);

        if (true) (() => { 1 })
        else 1 as number/*trailing*/
        (1);

        // Also missing `;` on LHS before visiting RHS
        ((() => { 1/*trailing*/})(), 1) + 1 as number/*trailing*/
        (1);
    }
    g = 2/*missing ; */
    public ["computed-field"] = 1
//  ;^^^^^
    h = 3/*missing ; */
    public ["computed-method"]() {}
//  ;^^^^^
    i = 4/*missing ; */
    private *generator() {}
//  ;^^^^^^
    j = 5/*missing ; */
    method(): void
//  ;^^^^^^^^^^^^^
    *[Symbol.iterator]() {}
    k = 6/*missing ; */
    private in = 1
//  ;^^^^^^
    l = 7/*missing ; */
    readonly instanceof: number
//  ;^^^^^^^           ^^^^^^^^
    m = 8/*missing ; */
    public in() {}
//  ;^^^^^
    n = 9/*missing ; */
    protected instanceof() {}
//  ;^^^^^^^^^
    o = 10/*missing ; */
    static [key: string]: any
//  ;^^^^^^^^^^^^^^^^^^^^^^^^
    ["computed-field-2"] = 1
    p = 11/*missing ; */
    readonly [key: number]: any
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^
    *generator2() {}
}

abstract class AbstractASI {
    f = 1/*missing ; */
    abstract method(): void
//  ;^^^^^^^^^^^^^^^^^^^^^^
    ["computed-method"]() {}
}

class NoASI {
    f = 1/*missing ; */
    static readonly ["computed-field"] = 1
//         ^^^^^^^^
    g = 2;
    private *generator() {}
//  ^^^^^^^
    h = 3;
    public ["computed-method"]() {}
//  ^^^^^^
    i = 4;
    static [key: string]: any
//  ^^^^^^^^^^^^^^^^^^^^^^^^^
    ["computed-field-2"] = 1
}

// Fields named like a modifier must not become a modifier of the next member
class ContextualModifierNames {
    get?
//     ;
    a() {}
    set!: number
//     ;^^^^^^^^
    b(v) {}
    static: number
//        ;^^^^^^^
    c() {}
    static get?: number
//            ;^^^^^^^^
    d() {}
}

class ContextualModifierNamesNoASI {
    get = 1 as number
//          ^^^^^^^^^
    a() {}
    async?: number
//       ^^^^^^^^^
    b() {}
    "set"?: number
//       ^^^^^^^^^
    c() {}
    static: number = 1
//        ^^^^^^^^
    d() {}
}

// Semi-colon preservation rules
let x;
interface I {}
let y;

let a
interface J {}
let b

function foo() {}
interface K {}

// Code written without semicolons: erasing TypeScript must not join the
// statements or class members either side of it.

    foo
    import type { T0 } from "./foo"
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    [foo].map(String)

    foo
    type T1 = 1
//  ;^^^^^^^^^^
    [foo].map(String)

    foo
    type T2<U> = U[]
//  ;^^^^^^^^^^^^^^^
    +foo

    foo
    interface I1 {}
//  ;^^^^^^^^^^^^^^
    -foo

    foo
    interface I2 { m(): void }
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^
    /re/.test("re")

    foo
    declare const d1: number
//  ;^^^^^^^^^^^^^^^^^^^^^^^
    <T,>(t: T) => t
//  ^^^^  ^^^

    foo
    declare let d2: number
//  ;^^^^^^^^^^^^^^^^^^^^^
    `t`

    foo
    declare function f1(): void
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^
    [foo]

    foo
    declare class C1 {}
//  ;^^^^^^^^^^^^^^^^^^
    `t`

    foo
    declare enum E1 {}
//  ;^^^^^^^^^^^^^^^^^
    +foo

    foo
    declare namespace N1 {}
//  ;^^^^^^^^^^^^^^^^^^^^^^
    -foo

    foo
    namespace N2 {}
//  ;^^^^^^^^^^^^^^
    [foo]

    foo
    namespace N3 { type X = 1 }
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^
    /re/.test("re")

    foo
    export type T3 = 1
//  ;^^^^^^^^^^^^^^^^^
    <T,>(t: T): T => t
//  ^^^^  ^^^ ^^^

    foo
    export interface I3 {}
//  ;^^^^^^^^^^^^^^^^^^^^^
    `t`

    foo
    export declare const d3: number
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    (foo)

    foo
    export type { T1 }
//  ;^^^^^^^^^^^^^^^^^
    [foo]

    foo
    export type * from "./foo"
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^
    +foo

    foo
    declare module "m" {}
//  ;^^^^^^^^^^^^^^^^^^^^
    -foo

    foo
    declare global {}
//  ;^^^^^^^^^^^^^^^^
    (foo)

    foo
    type T4 = 1
//  ;^^^^^^^^^^
    interface I4 {}
//  ;^^^^^^^^^^^^^^
    [foo]

// The statement before the newline ends with erased syntax
    let asNumber = foo as number
//                    ;^^^^^^^^^
    [asNumber]

    asNumber = foo satisfies number
//                ;^^^^^^^^^^^^^^^^
    `t`

    let conditional = foo ? foo : foo as number
//                                   ;^^^^^^^^^
    (conditional)

    let asArray = foo as unknown as number[]
//                    ^^^^^^^^^^;^^^^^^^^^^^
    [asArray]

// TypeScript reads these as one expression, so no `;` is added
    let nonNull = foo!
//                   ^
    (foo)

    let instantiated = String<number>
//                           ^^^^^^^^
    (foo)

function body() {
    foo
    type T = 1
//  ;^^^^^^^^^
    [foo].map(String)

    foo
    interface I {}
//  ;^^^^^^^^^^^^^
    /re/.test("re")

    let asNumber = foo as number
//                    ;^^^^^^^^^
    [asNumber]
}

{
    foo
    type T = 1
//  ;^^^^^^^^^
    `t`

    foo
    interface I {}
//  ;^^^^^^^^^^^^^
    <T,>(t: T) => t
//  ^^^^  ^^^
}

abstract class Members {
    foo = 1
    declare b: number
//  ;^^^^^^^^^^^^^^^^
    [Symbol.iterator]() {}

    c = 1
    abstract d: number
//  ;^^^^^^^^^^^^^^^^^
    *generator() {}

    e = 1
    private declare f: number
//  ;^^^^^^^^^^^^^^^^^^^^^^^^
    in = 1

    g = 1
    method(): void
//  ;^^^^^^^^^^^^^
    instanceof = 1
}

class ContextualModifierNamesNoSemicolons {
    get: number
//     ;^^^^^^^
    "foo" = 1
    set: number
//     ;^^^^^^^
    1 = 1
    static: number
//        ;^^^^^^^
    #b = 1
}

class OptionalContextualModifierNamesNoSemicolons {
    get?: number
//     ;^^^^^^^^
    accessor c = 1
    set!: number
//     ;^^^^^^^^
    async d() {}
    static?: number
//        ;^^^^^^^^
    static {}
}
