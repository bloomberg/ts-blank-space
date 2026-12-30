const foo = "";

foo
;          
(1);

foo
;          
``;

foo
;          
`${123}`;

function bar   () {
    bar//
       ;
    (1);
}

foo
;             
(1);

foo
;                
(1);

foo
;                     
(1);

foo
;                 
(1);

foo
;                     
(1);

foo
;                   
(1);

function f3()       {
    if (true)
        ;             
        console.log('f3'); // <- not part of the if
}

// https://github.com/nodejs/amaro/issues/24#issuecomment-2260548354
foo;         /*trailing*/
(1);
foo;                /*trailing*/
(1);
foo;                /*trailing*/
[0];

// No ASI:
foo                 /*trailing*/
+ "";

// More statement types and positions:
let car = 1;         /*trailing*/
(1);

class ASI {
    f = 1;         /*trailing*/
    ["method"]() {
        let v = 1;         /*trailing*/
        (1);

        if (true) (() => { 1 })
        else 1;         /*trailing*/
        (1);

        // Also missing `;` on LHS before visiting RHS
        ((() => { 1/*trailing*/})(), 1) + 1;         /*trailing*/
        (1);
    }
    g = 2/*missing ; */
    ;      ["computed-field"] = 1
//  ;^^^^^
    h = 3/*missing ; */
    ;      ["computed-method"]() {}
//  ;^^^^^
    i = 4/*missing ; */
    ;       *generator() {}
//  ;^^^^^^
    j = 5/*missing ; */
    ;             
//  ;^^^^^^^^^^^^^
    *[Symbol.iterator]() {}
    k = 6/*missing ; */
    ;       in = 1
//  ;^^^^^^
    l = 7/*missing ; */
    ;        instanceof        
//  ;^^^^^^^           ^^^^^^^^
    m = 8/*missing ; */
    ;      in() {}
//  ;^^^^^
    n = 9/*missing ; */
    ;         instanceof() {}
//  ;^^^^^^^^^
    o = 10/*missing ; */
    ;                        
//  ;^^^^^^^^^^^^^^^^^^^^^^^^
    ["computed-field-2"] = 1
    p = 11/*missing ; */
    ;                          
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^
    *generator2() {}
}

         class AbstractASI {
    f = 1/*missing ; */
    ;                      
//  ;^^^^^^^^^^^^^^^^^^^^^^
    ["computed-method"]() {}
}

class NoASI {
    f = 1/*missing ; */
    static          ["computed-field"] = 1
//         ^^^^^^^^
    g = 2;
            *generator() {}
//  ^^^^^^^
    h = 3;
           ["computed-method"]() {}
//  ^^^^^^
    i = 4;
                             
//  ^^^^^^^^^^^^^^^^^^^^^^^^^
    ["computed-field-2"] = 1
}

// Fields named like a modifier must not become a modifier of the next member
class ContextualModifierNames {
    get;
//     ;
    a() {}
    set;        
//     ;^^^^^^^^
    b(v) {}
    static;       
//        ;^^^^^^^
    c() {}
    static get;        
//            ;^^^^^^^^
    d() {}
}

class ContextualModifierNamesNoASI {
    get = 1;         
//          ^^^^^^^^^
    a() {}
    async         
//       ^^^^^^^^^
    b() {}
    "set"         
//       ^^^^^^^^^
    c() {}
    static         = 1
//        ^^^^^^^^
    d() {}
}

// Semi-colon preservation rules
let x;
              
let y;

let a
;             
let b

function foo() {}
;             

// Code written without semicolons: erasing TypeScript must not join the
// statements or class members either side of it.

    foo
    ;                              
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    [foo].map(String)

    foo
    ;          
//  ;^^^^^^^^^^
    [foo].map(String)

    foo
    ;               
//  ;^^^^^^^^^^^^^^^
    +foo

    foo
    ;              
//  ;^^^^^^^^^^^^^^
    -foo

    foo
    ;                         
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^
    /re/.test("re")

    foo
    ;                       
//  ;^^^^^^^^^^^^^^^^^^^^^^^
        (t   ) => t
//  ^^^^  ^^^

    foo
    ;                     
//  ;^^^^^^^^^^^^^^^^^^^^^
    `t`

    foo
    ;                          
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^
    [foo]

    foo
    ;                  
//  ;^^^^^^^^^^^^^^^^^^
    `t`

    foo
    ;                 
//  ;^^^^^^^^^^^^^^^^^
    +foo

    foo
    ;                      
//  ;^^^^^^^^^^^^^^^^^^^^^^
    -foo

    foo
    ;              
//  ;^^^^^^^^^^^^^^
    [foo]

    foo
    ;                          
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^
    /re/.test("re")

    foo
    ;                 
//  ;^^^^^^^^^^^^^^^^^
        (t   )    => t
//  ^^^^  ^^^ ^^^

    foo
    ;                     
//  ;^^^^^^^^^^^^^^^^^^^^^
    `t`

    foo
    ;                              
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
    (foo)

    foo
    ;                 
//  ;^^^^^^^^^^^^^^^^^
    [foo]

    foo
    ;                         
//  ;^^^^^^^^^^^^^^^^^^^^^^^^^
    +foo

    foo
    ;                    
//  ;^^^^^^^^^^^^^^^^^^^^
    -foo

    foo
    ;                
//  ;^^^^^^^^^^^^^^^^
    (foo)

    foo
    ;          
//  ;^^^^^^^^^^
    ;              
//  ;^^^^^^^^^^^^^^
    [foo]

// The statement before the newline ends with erased syntax
    let asNumber = foo;         
//                    ;^^^^^^^^^
    [asNumber]

    asNumber = foo;                
//                ;^^^^^^^^^^^^^^^^
    `t`

    let conditional = foo ? foo : foo;         
//                                   ;^^^^^^^^^
    (conditional)

    let asArray = foo           ;           
//                    ^^^^^^^^^^;^^^^^^^^^^^
    [asArray]

// TypeScript reads these as one expression, so no `;` is added
    let nonNull = foo 
//                   ^
    (foo)

    let instantiated = String        
//                           ^^^^^^^^
    (foo)

function body() {
    foo
    ;         
//  ;^^^^^^^^^
    [foo].map(String)

    foo
    ;             
//  ;^^^^^^^^^^^^^
    /re/.test("re")

    let asNumber = foo;         
//                    ;^^^^^^^^^
    [asNumber]
}

{
    foo
    ;         
//  ;^^^^^^^^^
    `t`

    foo
    ;             
//  ;^^^^^^^^^^^^^
        (t   ) => t
//  ^^^^  ^^^
}

         class Members {
    foo = 1
    ;                
//  ;^^^^^^^^^^^^^^^^
    [Symbol.iterator]() {}

    c = 1
    ;                 
//  ;^^^^^^^^^^^^^^^^^
    *generator() {}

    e = 1
    ;                        
//  ;^^^^^^^^^^^^^^^^^^^^^^^^
    in = 1

    g = 1
    ;             
//  ;^^^^^^^^^^^^^
    instanceof = 1
}

class ContextualModifierNamesNoSemicolons {
    get;       
//     ;^^^^^^^
    "foo" = 1
    set;       
//     ;^^^^^^^
    1 = 1
    static;       
//        ;^^^^^^^
    #b = 1
}

class OptionalContextualModifierNamesNoSemicolons {
    get;        
//     ;^^^^^^^^
    accessor c = 1
    set;        
//     ;^^^^^^^^
    async d() {}
    static;        
//        ;^^^^^^^^
    static {}
}
