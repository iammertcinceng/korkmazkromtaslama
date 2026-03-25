
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Cari
 * 
 */
export type Cari = $Result.DefaultSelection<Prisma.$CariPayload>
/**
 * Model Kategori
 * 
 */
export type Kategori = $Result.DefaultSelection<Prisma.$KategoriPayload>
/**
 * Model Islem
 * 
 */
export type Islem = $Result.DefaultSelection<Prisma.$IslemPayload>
/**
 * Model Ayar
 * 
 */
export type Ayar = $Result.DefaultSelection<Prisma.$AyarPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const IslemTipi: {
  GELIR: 'GELIR',
  GIDER: 'GIDER'
};

export type IslemTipi = (typeof IslemTipi)[keyof typeof IslemTipi]

}

export type IslemTipi = $Enums.IslemTipi

export const IslemTipi: typeof $Enums.IslemTipi

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Caris
 * const caris = await prisma.cari.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Caris
   * const caris = await prisma.cari.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.cari`: Exposes CRUD operations for the **Cari** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Caris
    * const caris = await prisma.cari.findMany()
    * ```
    */
  get cari(): Prisma.CariDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kategori`: Exposes CRUD operations for the **Kategori** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Kategoris
    * const kategoris = await prisma.kategori.findMany()
    * ```
    */
  get kategori(): Prisma.KategoriDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.islem`: Exposes CRUD operations for the **Islem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Islems
    * const islems = await prisma.islem.findMany()
    * ```
    */
  get islem(): Prisma.IslemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.ayar`: Exposes CRUD operations for the **Ayar** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Ayars
    * const ayars = await prisma.ayar.findMany()
    * ```
    */
  get ayar(): Prisma.AyarDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Cari: 'Cari',
    Kategori: 'Kategori',
    Islem: 'Islem',
    Ayar: 'Ayar'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "cari" | "kategori" | "islem" | "ayar"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Cari: {
        payload: Prisma.$CariPayload<ExtArgs>
        fields: Prisma.CariFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CariFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CariFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>
          }
          findFirst: {
            args: Prisma.CariFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CariFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>
          }
          findMany: {
            args: Prisma.CariFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>[]
          }
          create: {
            args: Prisma.CariCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>
          }
          createMany: {
            args: Prisma.CariCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CariCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>[]
          }
          delete: {
            args: Prisma.CariDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>
          }
          update: {
            args: Prisma.CariUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>
          }
          deleteMany: {
            args: Prisma.CariDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CariUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CariUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>[]
          }
          upsert: {
            args: Prisma.CariUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CariPayload>
          }
          aggregate: {
            args: Prisma.CariAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCari>
          }
          groupBy: {
            args: Prisma.CariGroupByArgs<ExtArgs>
            result: $Utils.Optional<CariGroupByOutputType>[]
          }
          count: {
            args: Prisma.CariCountArgs<ExtArgs>
            result: $Utils.Optional<CariCountAggregateOutputType> | number
          }
        }
      }
      Kategori: {
        payload: Prisma.$KategoriPayload<ExtArgs>
        fields: Prisma.KategoriFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KategoriFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KategoriFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>
          }
          findFirst: {
            args: Prisma.KategoriFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KategoriFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>
          }
          findMany: {
            args: Prisma.KategoriFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>[]
          }
          create: {
            args: Prisma.KategoriCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>
          }
          createMany: {
            args: Prisma.KategoriCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KategoriCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>[]
          }
          delete: {
            args: Prisma.KategoriDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>
          }
          update: {
            args: Prisma.KategoriUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>
          }
          deleteMany: {
            args: Prisma.KategoriDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KategoriUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KategoriUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>[]
          }
          upsert: {
            args: Prisma.KategoriUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KategoriPayload>
          }
          aggregate: {
            args: Prisma.KategoriAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKategori>
          }
          groupBy: {
            args: Prisma.KategoriGroupByArgs<ExtArgs>
            result: $Utils.Optional<KategoriGroupByOutputType>[]
          }
          count: {
            args: Prisma.KategoriCountArgs<ExtArgs>
            result: $Utils.Optional<KategoriCountAggregateOutputType> | number
          }
        }
      }
      Islem: {
        payload: Prisma.$IslemPayload<ExtArgs>
        fields: Prisma.IslemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IslemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IslemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>
          }
          findFirst: {
            args: Prisma.IslemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IslemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>
          }
          findMany: {
            args: Prisma.IslemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>[]
          }
          create: {
            args: Prisma.IslemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>
          }
          createMany: {
            args: Prisma.IslemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IslemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>[]
          }
          delete: {
            args: Prisma.IslemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>
          }
          update: {
            args: Prisma.IslemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>
          }
          deleteMany: {
            args: Prisma.IslemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IslemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.IslemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>[]
          }
          upsert: {
            args: Prisma.IslemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IslemPayload>
          }
          aggregate: {
            args: Prisma.IslemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIslem>
          }
          groupBy: {
            args: Prisma.IslemGroupByArgs<ExtArgs>
            result: $Utils.Optional<IslemGroupByOutputType>[]
          }
          count: {
            args: Prisma.IslemCountArgs<ExtArgs>
            result: $Utils.Optional<IslemCountAggregateOutputType> | number
          }
        }
      }
      Ayar: {
        payload: Prisma.$AyarPayload<ExtArgs>
        fields: Prisma.AyarFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AyarFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AyarFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>
          }
          findFirst: {
            args: Prisma.AyarFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AyarFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>
          }
          findMany: {
            args: Prisma.AyarFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>[]
          }
          create: {
            args: Prisma.AyarCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>
          }
          createMany: {
            args: Prisma.AyarCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AyarCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>[]
          }
          delete: {
            args: Prisma.AyarDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>
          }
          update: {
            args: Prisma.AyarUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>
          }
          deleteMany: {
            args: Prisma.AyarDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AyarUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AyarUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>[]
          }
          upsert: {
            args: Prisma.AyarUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AyarPayload>
          }
          aggregate: {
            args: Prisma.AyarAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAyar>
          }
          groupBy: {
            args: Prisma.AyarGroupByArgs<ExtArgs>
            result: $Utils.Optional<AyarGroupByOutputType>[]
          }
          count: {
            args: Prisma.AyarCountArgs<ExtArgs>
            result: $Utils.Optional<AyarCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    cari?: CariOmit
    kategori?: KategoriOmit
    islem?: IslemOmit
    ayar?: AyarOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type CariCountOutputType
   */

  export type CariCountOutputType = {
    islemler: number
  }

  export type CariCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    islemler?: boolean | CariCountOutputTypeCountIslemlerArgs
  }

  // Custom InputTypes
  /**
   * CariCountOutputType without action
   */
  export type CariCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CariCountOutputType
     */
    select?: CariCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CariCountOutputType without action
   */
  export type CariCountOutputTypeCountIslemlerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IslemWhereInput
  }


  /**
   * Count Type KategoriCountOutputType
   */

  export type KategoriCountOutputType = {
    islemler: number
  }

  export type KategoriCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    islemler?: boolean | KategoriCountOutputTypeCountIslemlerArgs
  }

  // Custom InputTypes
  /**
   * KategoriCountOutputType without action
   */
  export type KategoriCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KategoriCountOutputType
     */
    select?: KategoriCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * KategoriCountOutputType without action
   */
  export type KategoriCountOutputTypeCountIslemlerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IslemWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Cari
   */

  export type AggregateCari = {
    _count: CariCountAggregateOutputType | null
    _avg: CariAvgAggregateOutputType | null
    _sum: CariSumAggregateOutputType | null
    _min: CariMinAggregateOutputType | null
    _max: CariMaxAggregateOutputType | null
  }

  export type CariAvgAggregateOutputType = {
    id: number | null
  }

  export type CariSumAggregateOutputType = {
    id: number | null
  }

  export type CariMinAggregateOutputType = {
    id: number | null
    isim: string | null
    telefon: string | null
    email: string | null
    adres: string | null
    guncellemeTarihi: Date | null
  }

  export type CariMaxAggregateOutputType = {
    id: number | null
    isim: string | null
    telefon: string | null
    email: string | null
    adres: string | null
    guncellemeTarihi: Date | null
  }

  export type CariCountAggregateOutputType = {
    id: number
    isim: number
    telefon: number
    email: number
    adres: number
    guncellemeTarihi: number
    _all: number
  }


  export type CariAvgAggregateInputType = {
    id?: true
  }

  export type CariSumAggregateInputType = {
    id?: true
  }

  export type CariMinAggregateInputType = {
    id?: true
    isim?: true
    telefon?: true
    email?: true
    adres?: true
    guncellemeTarihi?: true
  }

  export type CariMaxAggregateInputType = {
    id?: true
    isim?: true
    telefon?: true
    email?: true
    adres?: true
    guncellemeTarihi?: true
  }

  export type CariCountAggregateInputType = {
    id?: true
    isim?: true
    telefon?: true
    email?: true
    adres?: true
    guncellemeTarihi?: true
    _all?: true
  }

  export type CariAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cari to aggregate.
     */
    where?: CariWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Caris to fetch.
     */
    orderBy?: CariOrderByWithRelationInput | CariOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CariWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Caris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Caris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Caris
    **/
    _count?: true | CariCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CariAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CariSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CariMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CariMaxAggregateInputType
  }

  export type GetCariAggregateType<T extends CariAggregateArgs> = {
        [P in keyof T & keyof AggregateCari]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCari[P]>
      : GetScalarType<T[P], AggregateCari[P]>
  }




  export type CariGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CariWhereInput
    orderBy?: CariOrderByWithAggregationInput | CariOrderByWithAggregationInput[]
    by: CariScalarFieldEnum[] | CariScalarFieldEnum
    having?: CariScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CariCountAggregateInputType | true
    _avg?: CariAvgAggregateInputType
    _sum?: CariSumAggregateInputType
    _min?: CariMinAggregateInputType
    _max?: CariMaxAggregateInputType
  }

  export type CariGroupByOutputType = {
    id: number
    isim: string
    telefon: string | null
    email: string | null
    adres: string | null
    guncellemeTarihi: Date
    _count: CariCountAggregateOutputType | null
    _avg: CariAvgAggregateOutputType | null
    _sum: CariSumAggregateOutputType | null
    _min: CariMinAggregateOutputType | null
    _max: CariMaxAggregateOutputType | null
  }

  type GetCariGroupByPayload<T extends CariGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CariGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CariGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CariGroupByOutputType[P]>
            : GetScalarType<T[P], CariGroupByOutputType[P]>
        }
      >
    >


  export type CariSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    isim?: boolean
    telefon?: boolean
    email?: boolean
    adres?: boolean
    guncellemeTarihi?: boolean
    islemler?: boolean | Cari$islemlerArgs<ExtArgs>
    _count?: boolean | CariCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["cari"]>

  export type CariSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    isim?: boolean
    telefon?: boolean
    email?: boolean
    adres?: boolean
    guncellemeTarihi?: boolean
  }, ExtArgs["result"]["cari"]>

  export type CariSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    isim?: boolean
    telefon?: boolean
    email?: boolean
    adres?: boolean
    guncellemeTarihi?: boolean
  }, ExtArgs["result"]["cari"]>

  export type CariSelectScalar = {
    id?: boolean
    isim?: boolean
    telefon?: boolean
    email?: boolean
    adres?: boolean
    guncellemeTarihi?: boolean
  }

  export type CariOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "isim" | "telefon" | "email" | "adres" | "guncellemeTarihi", ExtArgs["result"]["cari"]>
  export type CariInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    islemler?: boolean | Cari$islemlerArgs<ExtArgs>
    _count?: boolean | CariCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CariIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CariIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CariPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Cari"
    objects: {
      islemler: Prisma.$IslemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      isim: string
      telefon: string | null
      email: string | null
      adres: string | null
      guncellemeTarihi: Date
    }, ExtArgs["result"]["cari"]>
    composites: {}
  }

  type CariGetPayload<S extends boolean | null | undefined | CariDefaultArgs> = $Result.GetResult<Prisma.$CariPayload, S>

  type CariCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CariFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CariCountAggregateInputType | true
    }

  export interface CariDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Cari'], meta: { name: 'Cari' } }
    /**
     * Find zero or one Cari that matches the filter.
     * @param {CariFindUniqueArgs} args - Arguments to find a Cari
     * @example
     * // Get one Cari
     * const cari = await prisma.cari.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CariFindUniqueArgs>(args: SelectSubset<T, CariFindUniqueArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Cari that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CariFindUniqueOrThrowArgs} args - Arguments to find a Cari
     * @example
     * // Get one Cari
     * const cari = await prisma.cari.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CariFindUniqueOrThrowArgs>(args: SelectSubset<T, CariFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Cari that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CariFindFirstArgs} args - Arguments to find a Cari
     * @example
     * // Get one Cari
     * const cari = await prisma.cari.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CariFindFirstArgs>(args?: SelectSubset<T, CariFindFirstArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Cari that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CariFindFirstOrThrowArgs} args - Arguments to find a Cari
     * @example
     * // Get one Cari
     * const cari = await prisma.cari.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CariFindFirstOrThrowArgs>(args?: SelectSubset<T, CariFindFirstOrThrowArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Caris that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CariFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Caris
     * const caris = await prisma.cari.findMany()
     * 
     * // Get first 10 Caris
     * const caris = await prisma.cari.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cariWithIdOnly = await prisma.cari.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CariFindManyArgs>(args?: SelectSubset<T, CariFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Cari.
     * @param {CariCreateArgs} args - Arguments to create a Cari.
     * @example
     * // Create one Cari
     * const Cari = await prisma.cari.create({
     *   data: {
     *     // ... data to create a Cari
     *   }
     * })
     * 
     */
    create<T extends CariCreateArgs>(args: SelectSubset<T, CariCreateArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Caris.
     * @param {CariCreateManyArgs} args - Arguments to create many Caris.
     * @example
     * // Create many Caris
     * const cari = await prisma.cari.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CariCreateManyArgs>(args?: SelectSubset<T, CariCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Caris and returns the data saved in the database.
     * @param {CariCreateManyAndReturnArgs} args - Arguments to create many Caris.
     * @example
     * // Create many Caris
     * const cari = await prisma.cari.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Caris and only return the `id`
     * const cariWithIdOnly = await prisma.cari.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CariCreateManyAndReturnArgs>(args?: SelectSubset<T, CariCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Cari.
     * @param {CariDeleteArgs} args - Arguments to delete one Cari.
     * @example
     * // Delete one Cari
     * const Cari = await prisma.cari.delete({
     *   where: {
     *     // ... filter to delete one Cari
     *   }
     * })
     * 
     */
    delete<T extends CariDeleteArgs>(args: SelectSubset<T, CariDeleteArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Cari.
     * @param {CariUpdateArgs} args - Arguments to update one Cari.
     * @example
     * // Update one Cari
     * const cari = await prisma.cari.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CariUpdateArgs>(args: SelectSubset<T, CariUpdateArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Caris.
     * @param {CariDeleteManyArgs} args - Arguments to filter Caris to delete.
     * @example
     * // Delete a few Caris
     * const { count } = await prisma.cari.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CariDeleteManyArgs>(args?: SelectSubset<T, CariDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Caris.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CariUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Caris
     * const cari = await prisma.cari.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CariUpdateManyArgs>(args: SelectSubset<T, CariUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Caris and returns the data updated in the database.
     * @param {CariUpdateManyAndReturnArgs} args - Arguments to update many Caris.
     * @example
     * // Update many Caris
     * const cari = await prisma.cari.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Caris and only return the `id`
     * const cariWithIdOnly = await prisma.cari.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CariUpdateManyAndReturnArgs>(args: SelectSubset<T, CariUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Cari.
     * @param {CariUpsertArgs} args - Arguments to update or create a Cari.
     * @example
     * // Update or create a Cari
     * const cari = await prisma.cari.upsert({
     *   create: {
     *     // ... data to create a Cari
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Cari we want to update
     *   }
     * })
     */
    upsert<T extends CariUpsertArgs>(args: SelectSubset<T, CariUpsertArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Caris.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CariCountArgs} args - Arguments to filter Caris to count.
     * @example
     * // Count the number of Caris
     * const count = await prisma.cari.count({
     *   where: {
     *     // ... the filter for the Caris we want to count
     *   }
     * })
    **/
    count<T extends CariCountArgs>(
      args?: Subset<T, CariCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CariCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Cari.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CariAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CariAggregateArgs>(args: Subset<T, CariAggregateArgs>): Prisma.PrismaPromise<GetCariAggregateType<T>>

    /**
     * Group by Cari.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CariGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CariGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CariGroupByArgs['orderBy'] }
        : { orderBy?: CariGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CariGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCariGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Cari model
   */
  readonly fields: CariFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Cari.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CariClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    islemler<T extends Cari$islemlerArgs<ExtArgs> = {}>(args?: Subset<T, Cari$islemlerArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Cari model
   */
  interface CariFieldRefs {
    readonly id: FieldRef<"Cari", 'Int'>
    readonly isim: FieldRef<"Cari", 'String'>
    readonly telefon: FieldRef<"Cari", 'String'>
    readonly email: FieldRef<"Cari", 'String'>
    readonly adres: FieldRef<"Cari", 'String'>
    readonly guncellemeTarihi: FieldRef<"Cari", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Cari findUnique
   */
  export type CariFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * Filter, which Cari to fetch.
     */
    where: CariWhereUniqueInput
  }

  /**
   * Cari findUniqueOrThrow
   */
  export type CariFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * Filter, which Cari to fetch.
     */
    where: CariWhereUniqueInput
  }

  /**
   * Cari findFirst
   */
  export type CariFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * Filter, which Cari to fetch.
     */
    where?: CariWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Caris to fetch.
     */
    orderBy?: CariOrderByWithRelationInput | CariOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Caris.
     */
    cursor?: CariWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Caris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Caris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Caris.
     */
    distinct?: CariScalarFieldEnum | CariScalarFieldEnum[]
  }

  /**
   * Cari findFirstOrThrow
   */
  export type CariFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * Filter, which Cari to fetch.
     */
    where?: CariWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Caris to fetch.
     */
    orderBy?: CariOrderByWithRelationInput | CariOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Caris.
     */
    cursor?: CariWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Caris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Caris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Caris.
     */
    distinct?: CariScalarFieldEnum | CariScalarFieldEnum[]
  }

  /**
   * Cari findMany
   */
  export type CariFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * Filter, which Caris to fetch.
     */
    where?: CariWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Caris to fetch.
     */
    orderBy?: CariOrderByWithRelationInput | CariOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Caris.
     */
    cursor?: CariWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Caris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Caris.
     */
    skip?: number
    distinct?: CariScalarFieldEnum | CariScalarFieldEnum[]
  }

  /**
   * Cari create
   */
  export type CariCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * The data needed to create a Cari.
     */
    data: XOR<CariCreateInput, CariUncheckedCreateInput>
  }

  /**
   * Cari createMany
   */
  export type CariCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Caris.
     */
    data: CariCreateManyInput | CariCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cari createManyAndReturn
   */
  export type CariCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * The data used to create many Caris.
     */
    data: CariCreateManyInput | CariCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Cari update
   */
  export type CariUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * The data needed to update a Cari.
     */
    data: XOR<CariUpdateInput, CariUncheckedUpdateInput>
    /**
     * Choose, which Cari to update.
     */
    where: CariWhereUniqueInput
  }

  /**
   * Cari updateMany
   */
  export type CariUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Caris.
     */
    data: XOR<CariUpdateManyMutationInput, CariUncheckedUpdateManyInput>
    /**
     * Filter which Caris to update
     */
    where?: CariWhereInput
    /**
     * Limit how many Caris to update.
     */
    limit?: number
  }

  /**
   * Cari updateManyAndReturn
   */
  export type CariUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * The data used to update Caris.
     */
    data: XOR<CariUpdateManyMutationInput, CariUncheckedUpdateManyInput>
    /**
     * Filter which Caris to update
     */
    where?: CariWhereInput
    /**
     * Limit how many Caris to update.
     */
    limit?: number
  }

  /**
   * Cari upsert
   */
  export type CariUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * The filter to search for the Cari to update in case it exists.
     */
    where: CariWhereUniqueInput
    /**
     * In case the Cari found by the `where` argument doesn't exist, create a new Cari with this data.
     */
    create: XOR<CariCreateInput, CariUncheckedCreateInput>
    /**
     * In case the Cari was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CariUpdateInput, CariUncheckedUpdateInput>
  }

  /**
   * Cari delete
   */
  export type CariDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    /**
     * Filter which Cari to delete.
     */
    where: CariWhereUniqueInput
  }

  /**
   * Cari deleteMany
   */
  export type CariDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Caris to delete
     */
    where?: CariWhereInput
    /**
     * Limit how many Caris to delete.
     */
    limit?: number
  }

  /**
   * Cari.islemler
   */
  export type Cari$islemlerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    where?: IslemWhereInput
    orderBy?: IslemOrderByWithRelationInput | IslemOrderByWithRelationInput[]
    cursor?: IslemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IslemScalarFieldEnum | IslemScalarFieldEnum[]
  }

  /**
   * Cari without action
   */
  export type CariDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
  }


  /**
   * Model Kategori
   */

  export type AggregateKategori = {
    _count: KategoriCountAggregateOutputType | null
    _avg: KategoriAvgAggregateOutputType | null
    _sum: KategoriSumAggregateOutputType | null
    _min: KategoriMinAggregateOutputType | null
    _max: KategoriMaxAggregateOutputType | null
  }

  export type KategoriAvgAggregateOutputType = {
    id: number | null
  }

  export type KategoriSumAggregateOutputType = {
    id: number | null
  }

  export type KategoriMinAggregateOutputType = {
    id: number | null
    isim: string | null
    tip: $Enums.IslemTipi | null
  }

  export type KategoriMaxAggregateOutputType = {
    id: number | null
    isim: string | null
    tip: $Enums.IslemTipi | null
  }

  export type KategoriCountAggregateOutputType = {
    id: number
    isim: number
    tip: number
    _all: number
  }


  export type KategoriAvgAggregateInputType = {
    id?: true
  }

  export type KategoriSumAggregateInputType = {
    id?: true
  }

  export type KategoriMinAggregateInputType = {
    id?: true
    isim?: true
    tip?: true
  }

  export type KategoriMaxAggregateInputType = {
    id?: true
    isim?: true
    tip?: true
  }

  export type KategoriCountAggregateInputType = {
    id?: true
    isim?: true
    tip?: true
    _all?: true
  }

  export type KategoriAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Kategori to aggregate.
     */
    where?: KategoriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kategoris to fetch.
     */
    orderBy?: KategoriOrderByWithRelationInput | KategoriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KategoriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kategoris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kategoris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Kategoris
    **/
    _count?: true | KategoriCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KategoriAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KategoriSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KategoriMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KategoriMaxAggregateInputType
  }

  export type GetKategoriAggregateType<T extends KategoriAggregateArgs> = {
        [P in keyof T & keyof AggregateKategori]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKategori[P]>
      : GetScalarType<T[P], AggregateKategori[P]>
  }




  export type KategoriGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KategoriWhereInput
    orderBy?: KategoriOrderByWithAggregationInput | KategoriOrderByWithAggregationInput[]
    by: KategoriScalarFieldEnum[] | KategoriScalarFieldEnum
    having?: KategoriScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KategoriCountAggregateInputType | true
    _avg?: KategoriAvgAggregateInputType
    _sum?: KategoriSumAggregateInputType
    _min?: KategoriMinAggregateInputType
    _max?: KategoriMaxAggregateInputType
  }

  export type KategoriGroupByOutputType = {
    id: number
    isim: string
    tip: $Enums.IslemTipi
    _count: KategoriCountAggregateOutputType | null
    _avg: KategoriAvgAggregateOutputType | null
    _sum: KategoriSumAggregateOutputType | null
    _min: KategoriMinAggregateOutputType | null
    _max: KategoriMaxAggregateOutputType | null
  }

  type GetKategoriGroupByPayload<T extends KategoriGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KategoriGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KategoriGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KategoriGroupByOutputType[P]>
            : GetScalarType<T[P], KategoriGroupByOutputType[P]>
        }
      >
    >


  export type KategoriSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    isim?: boolean
    tip?: boolean
    islemler?: boolean | Kategori$islemlerArgs<ExtArgs>
    _count?: boolean | KategoriCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["kategori"]>

  export type KategoriSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    isim?: boolean
    tip?: boolean
  }, ExtArgs["result"]["kategori"]>

  export type KategoriSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    isim?: boolean
    tip?: boolean
  }, ExtArgs["result"]["kategori"]>

  export type KategoriSelectScalar = {
    id?: boolean
    isim?: boolean
    tip?: boolean
  }

  export type KategoriOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "isim" | "tip", ExtArgs["result"]["kategori"]>
  export type KategoriInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    islemler?: boolean | Kategori$islemlerArgs<ExtArgs>
    _count?: boolean | KategoriCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type KategoriIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type KategoriIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $KategoriPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Kategori"
    objects: {
      islemler: Prisma.$IslemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      isim: string
      tip: $Enums.IslemTipi
    }, ExtArgs["result"]["kategori"]>
    composites: {}
  }

  type KategoriGetPayload<S extends boolean | null | undefined | KategoriDefaultArgs> = $Result.GetResult<Prisma.$KategoriPayload, S>

  type KategoriCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KategoriFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KategoriCountAggregateInputType | true
    }

  export interface KategoriDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Kategori'], meta: { name: 'Kategori' } }
    /**
     * Find zero or one Kategori that matches the filter.
     * @param {KategoriFindUniqueArgs} args - Arguments to find a Kategori
     * @example
     * // Get one Kategori
     * const kategori = await prisma.kategori.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KategoriFindUniqueArgs>(args: SelectSubset<T, KategoriFindUniqueArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Kategori that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KategoriFindUniqueOrThrowArgs} args - Arguments to find a Kategori
     * @example
     * // Get one Kategori
     * const kategori = await prisma.kategori.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KategoriFindUniqueOrThrowArgs>(args: SelectSubset<T, KategoriFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Kategori that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KategoriFindFirstArgs} args - Arguments to find a Kategori
     * @example
     * // Get one Kategori
     * const kategori = await prisma.kategori.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KategoriFindFirstArgs>(args?: SelectSubset<T, KategoriFindFirstArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Kategori that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KategoriFindFirstOrThrowArgs} args - Arguments to find a Kategori
     * @example
     * // Get one Kategori
     * const kategori = await prisma.kategori.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KategoriFindFirstOrThrowArgs>(args?: SelectSubset<T, KategoriFindFirstOrThrowArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Kategoris that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KategoriFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Kategoris
     * const kategoris = await prisma.kategori.findMany()
     * 
     * // Get first 10 Kategoris
     * const kategoris = await prisma.kategori.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const kategoriWithIdOnly = await prisma.kategori.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KategoriFindManyArgs>(args?: SelectSubset<T, KategoriFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Kategori.
     * @param {KategoriCreateArgs} args - Arguments to create a Kategori.
     * @example
     * // Create one Kategori
     * const Kategori = await prisma.kategori.create({
     *   data: {
     *     // ... data to create a Kategori
     *   }
     * })
     * 
     */
    create<T extends KategoriCreateArgs>(args: SelectSubset<T, KategoriCreateArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Kategoris.
     * @param {KategoriCreateManyArgs} args - Arguments to create many Kategoris.
     * @example
     * // Create many Kategoris
     * const kategori = await prisma.kategori.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KategoriCreateManyArgs>(args?: SelectSubset<T, KategoriCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Kategoris and returns the data saved in the database.
     * @param {KategoriCreateManyAndReturnArgs} args - Arguments to create many Kategoris.
     * @example
     * // Create many Kategoris
     * const kategori = await prisma.kategori.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Kategoris and only return the `id`
     * const kategoriWithIdOnly = await prisma.kategori.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KategoriCreateManyAndReturnArgs>(args?: SelectSubset<T, KategoriCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Kategori.
     * @param {KategoriDeleteArgs} args - Arguments to delete one Kategori.
     * @example
     * // Delete one Kategori
     * const Kategori = await prisma.kategori.delete({
     *   where: {
     *     // ... filter to delete one Kategori
     *   }
     * })
     * 
     */
    delete<T extends KategoriDeleteArgs>(args: SelectSubset<T, KategoriDeleteArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Kategori.
     * @param {KategoriUpdateArgs} args - Arguments to update one Kategori.
     * @example
     * // Update one Kategori
     * const kategori = await prisma.kategori.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KategoriUpdateArgs>(args: SelectSubset<T, KategoriUpdateArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Kategoris.
     * @param {KategoriDeleteManyArgs} args - Arguments to filter Kategoris to delete.
     * @example
     * // Delete a few Kategoris
     * const { count } = await prisma.kategori.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KategoriDeleteManyArgs>(args?: SelectSubset<T, KategoriDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Kategoris.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KategoriUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Kategoris
     * const kategori = await prisma.kategori.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KategoriUpdateManyArgs>(args: SelectSubset<T, KategoriUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Kategoris and returns the data updated in the database.
     * @param {KategoriUpdateManyAndReturnArgs} args - Arguments to update many Kategoris.
     * @example
     * // Update many Kategoris
     * const kategori = await prisma.kategori.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Kategoris and only return the `id`
     * const kategoriWithIdOnly = await prisma.kategori.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends KategoriUpdateManyAndReturnArgs>(args: SelectSubset<T, KategoriUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Kategori.
     * @param {KategoriUpsertArgs} args - Arguments to update or create a Kategori.
     * @example
     * // Update or create a Kategori
     * const kategori = await prisma.kategori.upsert({
     *   create: {
     *     // ... data to create a Kategori
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Kategori we want to update
     *   }
     * })
     */
    upsert<T extends KategoriUpsertArgs>(args: SelectSubset<T, KategoriUpsertArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Kategoris.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KategoriCountArgs} args - Arguments to filter Kategoris to count.
     * @example
     * // Count the number of Kategoris
     * const count = await prisma.kategori.count({
     *   where: {
     *     // ... the filter for the Kategoris we want to count
     *   }
     * })
    **/
    count<T extends KategoriCountArgs>(
      args?: Subset<T, KategoriCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KategoriCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Kategori.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KategoriAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends KategoriAggregateArgs>(args: Subset<T, KategoriAggregateArgs>): Prisma.PrismaPromise<GetKategoriAggregateType<T>>

    /**
     * Group by Kategori.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KategoriGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends KategoriGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KategoriGroupByArgs['orderBy'] }
        : { orderBy?: KategoriGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, KategoriGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKategoriGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Kategori model
   */
  readonly fields: KategoriFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Kategori.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KategoriClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    islemler<T extends Kategori$islemlerArgs<ExtArgs> = {}>(args?: Subset<T, Kategori$islemlerArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Kategori model
   */
  interface KategoriFieldRefs {
    readonly id: FieldRef<"Kategori", 'Int'>
    readonly isim: FieldRef<"Kategori", 'String'>
    readonly tip: FieldRef<"Kategori", 'IslemTipi'>
  }
    

  // Custom InputTypes
  /**
   * Kategori findUnique
   */
  export type KategoriFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * Filter, which Kategori to fetch.
     */
    where: KategoriWhereUniqueInput
  }

  /**
   * Kategori findUniqueOrThrow
   */
  export type KategoriFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * Filter, which Kategori to fetch.
     */
    where: KategoriWhereUniqueInput
  }

  /**
   * Kategori findFirst
   */
  export type KategoriFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * Filter, which Kategori to fetch.
     */
    where?: KategoriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kategoris to fetch.
     */
    orderBy?: KategoriOrderByWithRelationInput | KategoriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Kategoris.
     */
    cursor?: KategoriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kategoris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kategoris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kategoris.
     */
    distinct?: KategoriScalarFieldEnum | KategoriScalarFieldEnum[]
  }

  /**
   * Kategori findFirstOrThrow
   */
  export type KategoriFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * Filter, which Kategori to fetch.
     */
    where?: KategoriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kategoris to fetch.
     */
    orderBy?: KategoriOrderByWithRelationInput | KategoriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Kategoris.
     */
    cursor?: KategoriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kategoris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kategoris.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kategoris.
     */
    distinct?: KategoriScalarFieldEnum | KategoriScalarFieldEnum[]
  }

  /**
   * Kategori findMany
   */
  export type KategoriFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * Filter, which Kategoris to fetch.
     */
    where?: KategoriWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kategoris to fetch.
     */
    orderBy?: KategoriOrderByWithRelationInput | KategoriOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Kategoris.
     */
    cursor?: KategoriWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kategoris from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kategoris.
     */
    skip?: number
    distinct?: KategoriScalarFieldEnum | KategoriScalarFieldEnum[]
  }

  /**
   * Kategori create
   */
  export type KategoriCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * The data needed to create a Kategori.
     */
    data: XOR<KategoriCreateInput, KategoriUncheckedCreateInput>
  }

  /**
   * Kategori createMany
   */
  export type KategoriCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Kategoris.
     */
    data: KategoriCreateManyInput | KategoriCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Kategori createManyAndReturn
   */
  export type KategoriCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * The data used to create many Kategoris.
     */
    data: KategoriCreateManyInput | KategoriCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Kategori update
   */
  export type KategoriUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * The data needed to update a Kategori.
     */
    data: XOR<KategoriUpdateInput, KategoriUncheckedUpdateInput>
    /**
     * Choose, which Kategori to update.
     */
    where: KategoriWhereUniqueInput
  }

  /**
   * Kategori updateMany
   */
  export type KategoriUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Kategoris.
     */
    data: XOR<KategoriUpdateManyMutationInput, KategoriUncheckedUpdateManyInput>
    /**
     * Filter which Kategoris to update
     */
    where?: KategoriWhereInput
    /**
     * Limit how many Kategoris to update.
     */
    limit?: number
  }

  /**
   * Kategori updateManyAndReturn
   */
  export type KategoriUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * The data used to update Kategoris.
     */
    data: XOR<KategoriUpdateManyMutationInput, KategoriUncheckedUpdateManyInput>
    /**
     * Filter which Kategoris to update
     */
    where?: KategoriWhereInput
    /**
     * Limit how many Kategoris to update.
     */
    limit?: number
  }

  /**
   * Kategori upsert
   */
  export type KategoriUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * The filter to search for the Kategori to update in case it exists.
     */
    where: KategoriWhereUniqueInput
    /**
     * In case the Kategori found by the `where` argument doesn't exist, create a new Kategori with this data.
     */
    create: XOR<KategoriCreateInput, KategoriUncheckedCreateInput>
    /**
     * In case the Kategori was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KategoriUpdateInput, KategoriUncheckedUpdateInput>
  }

  /**
   * Kategori delete
   */
  export type KategoriDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
    /**
     * Filter which Kategori to delete.
     */
    where: KategoriWhereUniqueInput
  }

  /**
   * Kategori deleteMany
   */
  export type KategoriDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Kategoris to delete
     */
    where?: KategoriWhereInput
    /**
     * Limit how many Kategoris to delete.
     */
    limit?: number
  }

  /**
   * Kategori.islemler
   */
  export type Kategori$islemlerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    where?: IslemWhereInput
    orderBy?: IslemOrderByWithRelationInput | IslemOrderByWithRelationInput[]
    cursor?: IslemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: IslemScalarFieldEnum | IslemScalarFieldEnum[]
  }

  /**
   * Kategori without action
   */
  export type KategoriDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kategori
     */
    select?: KategoriSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kategori
     */
    omit?: KategoriOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KategoriInclude<ExtArgs> | null
  }


  /**
   * Model Islem
   */

  export type AggregateIslem = {
    _count: IslemCountAggregateOutputType | null
    _avg: IslemAvgAggregateOutputType | null
    _sum: IslemSumAggregateOutputType | null
    _min: IslemMinAggregateOutputType | null
    _max: IslemMaxAggregateOutputType | null
  }

  export type IslemAvgAggregateOutputType = {
    id: number | null
    cariId: number | null
    kategoriId: number | null
    tutar: number | null
  }

  export type IslemSumAggregateOutputType = {
    id: number | null
    cariId: number | null
    kategoriId: number | null
    tutar: number | null
  }

  export type IslemMinAggregateOutputType = {
    id: number | null
    cariId: number | null
    kategoriId: number | null
    tutar: number | null
    tarih: Date | null
    aciklama: string | null
    isDeleted: boolean | null
  }

  export type IslemMaxAggregateOutputType = {
    id: number | null
    cariId: number | null
    kategoriId: number | null
    tutar: number | null
    tarih: Date | null
    aciklama: string | null
    isDeleted: boolean | null
  }

  export type IslemCountAggregateOutputType = {
    id: number
    cariId: number
    kategoriId: number
    tutar: number
    tarih: number
    aciklama: number
    etiketler: number
    isDeleted: number
    gecmis: number
    _all: number
  }


  export type IslemAvgAggregateInputType = {
    id?: true
    cariId?: true
    kategoriId?: true
    tutar?: true
  }

  export type IslemSumAggregateInputType = {
    id?: true
    cariId?: true
    kategoriId?: true
    tutar?: true
  }

  export type IslemMinAggregateInputType = {
    id?: true
    cariId?: true
    kategoriId?: true
    tutar?: true
    tarih?: true
    aciklama?: true
    isDeleted?: true
  }

  export type IslemMaxAggregateInputType = {
    id?: true
    cariId?: true
    kategoriId?: true
    tutar?: true
    tarih?: true
    aciklama?: true
    isDeleted?: true
  }

  export type IslemCountAggregateInputType = {
    id?: true
    cariId?: true
    kategoriId?: true
    tutar?: true
    tarih?: true
    aciklama?: true
    etiketler?: true
    isDeleted?: true
    gecmis?: true
    _all?: true
  }

  export type IslemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Islem to aggregate.
     */
    where?: IslemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Islems to fetch.
     */
    orderBy?: IslemOrderByWithRelationInput | IslemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IslemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Islems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Islems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Islems
    **/
    _count?: true | IslemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: IslemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: IslemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IslemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IslemMaxAggregateInputType
  }

  export type GetIslemAggregateType<T extends IslemAggregateArgs> = {
        [P in keyof T & keyof AggregateIslem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIslem[P]>
      : GetScalarType<T[P], AggregateIslem[P]>
  }




  export type IslemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IslemWhereInput
    orderBy?: IslemOrderByWithAggregationInput | IslemOrderByWithAggregationInput[]
    by: IslemScalarFieldEnum[] | IslemScalarFieldEnum
    having?: IslemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IslemCountAggregateInputType | true
    _avg?: IslemAvgAggregateInputType
    _sum?: IslemSumAggregateInputType
    _min?: IslemMinAggregateInputType
    _max?: IslemMaxAggregateInputType
  }

  export type IslemGroupByOutputType = {
    id: number
    cariId: number | null
    kategoriId: number
    tutar: number
    tarih: Date
    aciklama: string | null
    etiketler: JsonValue
    isDeleted: boolean
    gecmis: JsonValue
    _count: IslemCountAggregateOutputType | null
    _avg: IslemAvgAggregateOutputType | null
    _sum: IslemSumAggregateOutputType | null
    _min: IslemMinAggregateOutputType | null
    _max: IslemMaxAggregateOutputType | null
  }

  type GetIslemGroupByPayload<T extends IslemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IslemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IslemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IslemGroupByOutputType[P]>
            : GetScalarType<T[P], IslemGroupByOutputType[P]>
        }
      >
    >


  export type IslemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cariId?: boolean
    kategoriId?: boolean
    tutar?: boolean
    tarih?: boolean
    aciklama?: boolean
    etiketler?: boolean
    isDeleted?: boolean
    gecmis?: boolean
    cari?: boolean | Islem$cariArgs<ExtArgs>
    kategori?: boolean | KategoriDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["islem"]>

  export type IslemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cariId?: boolean
    kategoriId?: boolean
    tutar?: boolean
    tarih?: boolean
    aciklama?: boolean
    etiketler?: boolean
    isDeleted?: boolean
    gecmis?: boolean
    cari?: boolean | Islem$cariArgs<ExtArgs>
    kategori?: boolean | KategoriDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["islem"]>

  export type IslemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    cariId?: boolean
    kategoriId?: boolean
    tutar?: boolean
    tarih?: boolean
    aciklama?: boolean
    etiketler?: boolean
    isDeleted?: boolean
    gecmis?: boolean
    cari?: boolean | Islem$cariArgs<ExtArgs>
    kategori?: boolean | KategoriDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["islem"]>

  export type IslemSelectScalar = {
    id?: boolean
    cariId?: boolean
    kategoriId?: boolean
    tutar?: boolean
    tarih?: boolean
    aciklama?: boolean
    etiketler?: boolean
    isDeleted?: boolean
    gecmis?: boolean
  }

  export type IslemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "cariId" | "kategoriId" | "tutar" | "tarih" | "aciklama" | "etiketler" | "isDeleted" | "gecmis", ExtArgs["result"]["islem"]>
  export type IslemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cari?: boolean | Islem$cariArgs<ExtArgs>
    kategori?: boolean | KategoriDefaultArgs<ExtArgs>
  }
  export type IslemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cari?: boolean | Islem$cariArgs<ExtArgs>
    kategori?: boolean | KategoriDefaultArgs<ExtArgs>
  }
  export type IslemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cari?: boolean | Islem$cariArgs<ExtArgs>
    kategori?: boolean | KategoriDefaultArgs<ExtArgs>
  }

  export type $IslemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Islem"
    objects: {
      cari: Prisma.$CariPayload<ExtArgs> | null
      kategori: Prisma.$KategoriPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      cariId: number | null
      kategoriId: number
      tutar: number
      tarih: Date
      aciklama: string | null
      etiketler: Prisma.JsonValue
      isDeleted: boolean
      gecmis: Prisma.JsonValue
    }, ExtArgs["result"]["islem"]>
    composites: {}
  }

  type IslemGetPayload<S extends boolean | null | undefined | IslemDefaultArgs> = $Result.GetResult<Prisma.$IslemPayload, S>

  type IslemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<IslemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: IslemCountAggregateInputType | true
    }

  export interface IslemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Islem'], meta: { name: 'Islem' } }
    /**
     * Find zero or one Islem that matches the filter.
     * @param {IslemFindUniqueArgs} args - Arguments to find a Islem
     * @example
     * // Get one Islem
     * const islem = await prisma.islem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IslemFindUniqueArgs>(args: SelectSubset<T, IslemFindUniqueArgs<ExtArgs>>): Prisma__IslemClient<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Islem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {IslemFindUniqueOrThrowArgs} args - Arguments to find a Islem
     * @example
     * // Get one Islem
     * const islem = await prisma.islem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IslemFindUniqueOrThrowArgs>(args: SelectSubset<T, IslemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IslemClient<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Islem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IslemFindFirstArgs} args - Arguments to find a Islem
     * @example
     * // Get one Islem
     * const islem = await prisma.islem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IslemFindFirstArgs>(args?: SelectSubset<T, IslemFindFirstArgs<ExtArgs>>): Prisma__IslemClient<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Islem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IslemFindFirstOrThrowArgs} args - Arguments to find a Islem
     * @example
     * // Get one Islem
     * const islem = await prisma.islem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IslemFindFirstOrThrowArgs>(args?: SelectSubset<T, IslemFindFirstOrThrowArgs<ExtArgs>>): Prisma__IslemClient<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Islems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IslemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Islems
     * const islems = await prisma.islem.findMany()
     * 
     * // Get first 10 Islems
     * const islems = await prisma.islem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const islemWithIdOnly = await prisma.islem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IslemFindManyArgs>(args?: SelectSubset<T, IslemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Islem.
     * @param {IslemCreateArgs} args - Arguments to create a Islem.
     * @example
     * // Create one Islem
     * const Islem = await prisma.islem.create({
     *   data: {
     *     // ... data to create a Islem
     *   }
     * })
     * 
     */
    create<T extends IslemCreateArgs>(args: SelectSubset<T, IslemCreateArgs<ExtArgs>>): Prisma__IslemClient<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Islems.
     * @param {IslemCreateManyArgs} args - Arguments to create many Islems.
     * @example
     * // Create many Islems
     * const islem = await prisma.islem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IslemCreateManyArgs>(args?: SelectSubset<T, IslemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Islems and returns the data saved in the database.
     * @param {IslemCreateManyAndReturnArgs} args - Arguments to create many Islems.
     * @example
     * // Create many Islems
     * const islem = await prisma.islem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Islems and only return the `id`
     * const islemWithIdOnly = await prisma.islem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IslemCreateManyAndReturnArgs>(args?: SelectSubset<T, IslemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Islem.
     * @param {IslemDeleteArgs} args - Arguments to delete one Islem.
     * @example
     * // Delete one Islem
     * const Islem = await prisma.islem.delete({
     *   where: {
     *     // ... filter to delete one Islem
     *   }
     * })
     * 
     */
    delete<T extends IslemDeleteArgs>(args: SelectSubset<T, IslemDeleteArgs<ExtArgs>>): Prisma__IslemClient<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Islem.
     * @param {IslemUpdateArgs} args - Arguments to update one Islem.
     * @example
     * // Update one Islem
     * const islem = await prisma.islem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IslemUpdateArgs>(args: SelectSubset<T, IslemUpdateArgs<ExtArgs>>): Prisma__IslemClient<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Islems.
     * @param {IslemDeleteManyArgs} args - Arguments to filter Islems to delete.
     * @example
     * // Delete a few Islems
     * const { count } = await prisma.islem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IslemDeleteManyArgs>(args?: SelectSubset<T, IslemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Islems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IslemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Islems
     * const islem = await prisma.islem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IslemUpdateManyArgs>(args: SelectSubset<T, IslemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Islems and returns the data updated in the database.
     * @param {IslemUpdateManyAndReturnArgs} args - Arguments to update many Islems.
     * @example
     * // Update many Islems
     * const islem = await prisma.islem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Islems and only return the `id`
     * const islemWithIdOnly = await prisma.islem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends IslemUpdateManyAndReturnArgs>(args: SelectSubset<T, IslemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Islem.
     * @param {IslemUpsertArgs} args - Arguments to update or create a Islem.
     * @example
     * // Update or create a Islem
     * const islem = await prisma.islem.upsert({
     *   create: {
     *     // ... data to create a Islem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Islem we want to update
     *   }
     * })
     */
    upsert<T extends IslemUpsertArgs>(args: SelectSubset<T, IslemUpsertArgs<ExtArgs>>): Prisma__IslemClient<$Result.GetResult<Prisma.$IslemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Islems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IslemCountArgs} args - Arguments to filter Islems to count.
     * @example
     * // Count the number of Islems
     * const count = await prisma.islem.count({
     *   where: {
     *     // ... the filter for the Islems we want to count
     *   }
     * })
    **/
    count<T extends IslemCountArgs>(
      args?: Subset<T, IslemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IslemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Islem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IslemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IslemAggregateArgs>(args: Subset<T, IslemAggregateArgs>): Prisma.PrismaPromise<GetIslemAggregateType<T>>

    /**
     * Group by Islem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IslemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IslemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IslemGroupByArgs['orderBy'] }
        : { orderBy?: IslemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IslemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIslemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Islem model
   */
  readonly fields: IslemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Islem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IslemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    cari<T extends Islem$cariArgs<ExtArgs> = {}>(args?: Subset<T, Islem$cariArgs<ExtArgs>>): Prisma__CariClient<$Result.GetResult<Prisma.$CariPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    kategori<T extends KategoriDefaultArgs<ExtArgs> = {}>(args?: Subset<T, KategoriDefaultArgs<ExtArgs>>): Prisma__KategoriClient<$Result.GetResult<Prisma.$KategoriPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Islem model
   */
  interface IslemFieldRefs {
    readonly id: FieldRef<"Islem", 'Int'>
    readonly cariId: FieldRef<"Islem", 'Int'>
    readonly kategoriId: FieldRef<"Islem", 'Int'>
    readonly tutar: FieldRef<"Islem", 'Float'>
    readonly tarih: FieldRef<"Islem", 'DateTime'>
    readonly aciklama: FieldRef<"Islem", 'String'>
    readonly etiketler: FieldRef<"Islem", 'Json'>
    readonly isDeleted: FieldRef<"Islem", 'Boolean'>
    readonly gecmis: FieldRef<"Islem", 'Json'>
  }
    

  // Custom InputTypes
  /**
   * Islem findUnique
   */
  export type IslemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * Filter, which Islem to fetch.
     */
    where: IslemWhereUniqueInput
  }

  /**
   * Islem findUniqueOrThrow
   */
  export type IslemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * Filter, which Islem to fetch.
     */
    where: IslemWhereUniqueInput
  }

  /**
   * Islem findFirst
   */
  export type IslemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * Filter, which Islem to fetch.
     */
    where?: IslemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Islems to fetch.
     */
    orderBy?: IslemOrderByWithRelationInput | IslemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Islems.
     */
    cursor?: IslemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Islems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Islems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Islems.
     */
    distinct?: IslemScalarFieldEnum | IslemScalarFieldEnum[]
  }

  /**
   * Islem findFirstOrThrow
   */
  export type IslemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * Filter, which Islem to fetch.
     */
    where?: IslemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Islems to fetch.
     */
    orderBy?: IslemOrderByWithRelationInput | IslemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Islems.
     */
    cursor?: IslemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Islems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Islems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Islems.
     */
    distinct?: IslemScalarFieldEnum | IslemScalarFieldEnum[]
  }

  /**
   * Islem findMany
   */
  export type IslemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * Filter, which Islems to fetch.
     */
    where?: IslemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Islems to fetch.
     */
    orderBy?: IslemOrderByWithRelationInput | IslemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Islems.
     */
    cursor?: IslemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Islems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Islems.
     */
    skip?: number
    distinct?: IslemScalarFieldEnum | IslemScalarFieldEnum[]
  }

  /**
   * Islem create
   */
  export type IslemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * The data needed to create a Islem.
     */
    data: XOR<IslemCreateInput, IslemUncheckedCreateInput>
  }

  /**
   * Islem createMany
   */
  export type IslemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Islems.
     */
    data: IslemCreateManyInput | IslemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Islem createManyAndReturn
   */
  export type IslemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * The data used to create many Islems.
     */
    data: IslemCreateManyInput | IslemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Islem update
   */
  export type IslemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * The data needed to update a Islem.
     */
    data: XOR<IslemUpdateInput, IslemUncheckedUpdateInput>
    /**
     * Choose, which Islem to update.
     */
    where: IslemWhereUniqueInput
  }

  /**
   * Islem updateMany
   */
  export type IslemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Islems.
     */
    data: XOR<IslemUpdateManyMutationInput, IslemUncheckedUpdateManyInput>
    /**
     * Filter which Islems to update
     */
    where?: IslemWhereInput
    /**
     * Limit how many Islems to update.
     */
    limit?: number
  }

  /**
   * Islem updateManyAndReturn
   */
  export type IslemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * The data used to update Islems.
     */
    data: XOR<IslemUpdateManyMutationInput, IslemUncheckedUpdateManyInput>
    /**
     * Filter which Islems to update
     */
    where?: IslemWhereInput
    /**
     * Limit how many Islems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Islem upsert
   */
  export type IslemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * The filter to search for the Islem to update in case it exists.
     */
    where: IslemWhereUniqueInput
    /**
     * In case the Islem found by the `where` argument doesn't exist, create a new Islem with this data.
     */
    create: XOR<IslemCreateInput, IslemUncheckedCreateInput>
    /**
     * In case the Islem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IslemUpdateInput, IslemUncheckedUpdateInput>
  }

  /**
   * Islem delete
   */
  export type IslemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
    /**
     * Filter which Islem to delete.
     */
    where: IslemWhereUniqueInput
  }

  /**
   * Islem deleteMany
   */
  export type IslemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Islems to delete
     */
    where?: IslemWhereInput
    /**
     * Limit how many Islems to delete.
     */
    limit?: number
  }

  /**
   * Islem.cari
   */
  export type Islem$cariArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cari
     */
    select?: CariSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Cari
     */
    omit?: CariOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CariInclude<ExtArgs> | null
    where?: CariWhereInput
  }

  /**
   * Islem without action
   */
  export type IslemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Islem
     */
    select?: IslemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Islem
     */
    omit?: IslemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IslemInclude<ExtArgs> | null
  }


  /**
   * Model Ayar
   */

  export type AggregateAyar = {
    _count: AyarCountAggregateOutputType | null
    _avg: AyarAvgAggregateOutputType | null
    _sum: AyarSumAggregateOutputType | null
    _min: AyarMinAggregateOutputType | null
    _max: AyarMaxAggregateOutputType | null
  }

  export type AyarAvgAggregateOutputType = {
    id: number | null
  }

  export type AyarSumAggregateOutputType = {
    id: number | null
  }

  export type AyarMinAggregateOutputType = {
    id: number | null
    anahtar: string | null
    deger: string | null
  }

  export type AyarMaxAggregateOutputType = {
    id: number | null
    anahtar: string | null
    deger: string | null
  }

  export type AyarCountAggregateOutputType = {
    id: number
    anahtar: number
    deger: number
    _all: number
  }


  export type AyarAvgAggregateInputType = {
    id?: true
  }

  export type AyarSumAggregateInputType = {
    id?: true
  }

  export type AyarMinAggregateInputType = {
    id?: true
    anahtar?: true
    deger?: true
  }

  export type AyarMaxAggregateInputType = {
    id?: true
    anahtar?: true
    deger?: true
  }

  export type AyarCountAggregateInputType = {
    id?: true
    anahtar?: true
    deger?: true
    _all?: true
  }

  export type AyarAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Ayar to aggregate.
     */
    where?: AyarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Ayars to fetch.
     */
    orderBy?: AyarOrderByWithRelationInput | AyarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AyarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Ayars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Ayars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Ayars
    **/
    _count?: true | AyarCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AyarAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AyarSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AyarMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AyarMaxAggregateInputType
  }

  export type GetAyarAggregateType<T extends AyarAggregateArgs> = {
        [P in keyof T & keyof AggregateAyar]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAyar[P]>
      : GetScalarType<T[P], AggregateAyar[P]>
  }




  export type AyarGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AyarWhereInput
    orderBy?: AyarOrderByWithAggregationInput | AyarOrderByWithAggregationInput[]
    by: AyarScalarFieldEnum[] | AyarScalarFieldEnum
    having?: AyarScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AyarCountAggregateInputType | true
    _avg?: AyarAvgAggregateInputType
    _sum?: AyarSumAggregateInputType
    _min?: AyarMinAggregateInputType
    _max?: AyarMaxAggregateInputType
  }

  export type AyarGroupByOutputType = {
    id: number
    anahtar: string
    deger: string
    _count: AyarCountAggregateOutputType | null
    _avg: AyarAvgAggregateOutputType | null
    _sum: AyarSumAggregateOutputType | null
    _min: AyarMinAggregateOutputType | null
    _max: AyarMaxAggregateOutputType | null
  }

  type GetAyarGroupByPayload<T extends AyarGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AyarGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AyarGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AyarGroupByOutputType[P]>
            : GetScalarType<T[P], AyarGroupByOutputType[P]>
        }
      >
    >


  export type AyarSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    anahtar?: boolean
    deger?: boolean
  }, ExtArgs["result"]["ayar"]>

  export type AyarSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    anahtar?: boolean
    deger?: boolean
  }, ExtArgs["result"]["ayar"]>

  export type AyarSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    anahtar?: boolean
    deger?: boolean
  }, ExtArgs["result"]["ayar"]>

  export type AyarSelectScalar = {
    id?: boolean
    anahtar?: boolean
    deger?: boolean
  }

  export type AyarOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "anahtar" | "deger", ExtArgs["result"]["ayar"]>

  export type $AyarPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Ayar"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      anahtar: string
      deger: string
    }, ExtArgs["result"]["ayar"]>
    composites: {}
  }

  type AyarGetPayload<S extends boolean | null | undefined | AyarDefaultArgs> = $Result.GetResult<Prisma.$AyarPayload, S>

  type AyarCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AyarFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AyarCountAggregateInputType | true
    }

  export interface AyarDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Ayar'], meta: { name: 'Ayar' } }
    /**
     * Find zero or one Ayar that matches the filter.
     * @param {AyarFindUniqueArgs} args - Arguments to find a Ayar
     * @example
     * // Get one Ayar
     * const ayar = await prisma.ayar.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AyarFindUniqueArgs>(args: SelectSubset<T, AyarFindUniqueArgs<ExtArgs>>): Prisma__AyarClient<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Ayar that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AyarFindUniqueOrThrowArgs} args - Arguments to find a Ayar
     * @example
     * // Get one Ayar
     * const ayar = await prisma.ayar.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AyarFindUniqueOrThrowArgs>(args: SelectSubset<T, AyarFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AyarClient<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Ayar that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AyarFindFirstArgs} args - Arguments to find a Ayar
     * @example
     * // Get one Ayar
     * const ayar = await prisma.ayar.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AyarFindFirstArgs>(args?: SelectSubset<T, AyarFindFirstArgs<ExtArgs>>): Prisma__AyarClient<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Ayar that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AyarFindFirstOrThrowArgs} args - Arguments to find a Ayar
     * @example
     * // Get one Ayar
     * const ayar = await prisma.ayar.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AyarFindFirstOrThrowArgs>(args?: SelectSubset<T, AyarFindFirstOrThrowArgs<ExtArgs>>): Prisma__AyarClient<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Ayars that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AyarFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Ayars
     * const ayars = await prisma.ayar.findMany()
     * 
     * // Get first 10 Ayars
     * const ayars = await prisma.ayar.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ayarWithIdOnly = await prisma.ayar.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AyarFindManyArgs>(args?: SelectSubset<T, AyarFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Ayar.
     * @param {AyarCreateArgs} args - Arguments to create a Ayar.
     * @example
     * // Create one Ayar
     * const Ayar = await prisma.ayar.create({
     *   data: {
     *     // ... data to create a Ayar
     *   }
     * })
     * 
     */
    create<T extends AyarCreateArgs>(args: SelectSubset<T, AyarCreateArgs<ExtArgs>>): Prisma__AyarClient<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Ayars.
     * @param {AyarCreateManyArgs} args - Arguments to create many Ayars.
     * @example
     * // Create many Ayars
     * const ayar = await prisma.ayar.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AyarCreateManyArgs>(args?: SelectSubset<T, AyarCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Ayars and returns the data saved in the database.
     * @param {AyarCreateManyAndReturnArgs} args - Arguments to create many Ayars.
     * @example
     * // Create many Ayars
     * const ayar = await prisma.ayar.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Ayars and only return the `id`
     * const ayarWithIdOnly = await prisma.ayar.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AyarCreateManyAndReturnArgs>(args?: SelectSubset<T, AyarCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Ayar.
     * @param {AyarDeleteArgs} args - Arguments to delete one Ayar.
     * @example
     * // Delete one Ayar
     * const Ayar = await prisma.ayar.delete({
     *   where: {
     *     // ... filter to delete one Ayar
     *   }
     * })
     * 
     */
    delete<T extends AyarDeleteArgs>(args: SelectSubset<T, AyarDeleteArgs<ExtArgs>>): Prisma__AyarClient<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Ayar.
     * @param {AyarUpdateArgs} args - Arguments to update one Ayar.
     * @example
     * // Update one Ayar
     * const ayar = await prisma.ayar.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AyarUpdateArgs>(args: SelectSubset<T, AyarUpdateArgs<ExtArgs>>): Prisma__AyarClient<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Ayars.
     * @param {AyarDeleteManyArgs} args - Arguments to filter Ayars to delete.
     * @example
     * // Delete a few Ayars
     * const { count } = await prisma.ayar.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AyarDeleteManyArgs>(args?: SelectSubset<T, AyarDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Ayars.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AyarUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Ayars
     * const ayar = await prisma.ayar.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AyarUpdateManyArgs>(args: SelectSubset<T, AyarUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Ayars and returns the data updated in the database.
     * @param {AyarUpdateManyAndReturnArgs} args - Arguments to update many Ayars.
     * @example
     * // Update many Ayars
     * const ayar = await prisma.ayar.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Ayars and only return the `id`
     * const ayarWithIdOnly = await prisma.ayar.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AyarUpdateManyAndReturnArgs>(args: SelectSubset<T, AyarUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Ayar.
     * @param {AyarUpsertArgs} args - Arguments to update or create a Ayar.
     * @example
     * // Update or create a Ayar
     * const ayar = await prisma.ayar.upsert({
     *   create: {
     *     // ... data to create a Ayar
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Ayar we want to update
     *   }
     * })
     */
    upsert<T extends AyarUpsertArgs>(args: SelectSubset<T, AyarUpsertArgs<ExtArgs>>): Prisma__AyarClient<$Result.GetResult<Prisma.$AyarPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Ayars.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AyarCountArgs} args - Arguments to filter Ayars to count.
     * @example
     * // Count the number of Ayars
     * const count = await prisma.ayar.count({
     *   where: {
     *     // ... the filter for the Ayars we want to count
     *   }
     * })
    **/
    count<T extends AyarCountArgs>(
      args?: Subset<T, AyarCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AyarCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Ayar.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AyarAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AyarAggregateArgs>(args: Subset<T, AyarAggregateArgs>): Prisma.PrismaPromise<GetAyarAggregateType<T>>

    /**
     * Group by Ayar.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AyarGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AyarGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AyarGroupByArgs['orderBy'] }
        : { orderBy?: AyarGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AyarGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAyarGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Ayar model
   */
  readonly fields: AyarFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Ayar.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AyarClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Ayar model
   */
  interface AyarFieldRefs {
    readonly id: FieldRef<"Ayar", 'Int'>
    readonly anahtar: FieldRef<"Ayar", 'String'>
    readonly deger: FieldRef<"Ayar", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Ayar findUnique
   */
  export type AyarFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * Filter, which Ayar to fetch.
     */
    where: AyarWhereUniqueInput
  }

  /**
   * Ayar findUniqueOrThrow
   */
  export type AyarFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * Filter, which Ayar to fetch.
     */
    where: AyarWhereUniqueInput
  }

  /**
   * Ayar findFirst
   */
  export type AyarFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * Filter, which Ayar to fetch.
     */
    where?: AyarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Ayars to fetch.
     */
    orderBy?: AyarOrderByWithRelationInput | AyarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Ayars.
     */
    cursor?: AyarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Ayars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Ayars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Ayars.
     */
    distinct?: AyarScalarFieldEnum | AyarScalarFieldEnum[]
  }

  /**
   * Ayar findFirstOrThrow
   */
  export type AyarFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * Filter, which Ayar to fetch.
     */
    where?: AyarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Ayars to fetch.
     */
    orderBy?: AyarOrderByWithRelationInput | AyarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Ayars.
     */
    cursor?: AyarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Ayars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Ayars.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Ayars.
     */
    distinct?: AyarScalarFieldEnum | AyarScalarFieldEnum[]
  }

  /**
   * Ayar findMany
   */
  export type AyarFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * Filter, which Ayars to fetch.
     */
    where?: AyarWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Ayars to fetch.
     */
    orderBy?: AyarOrderByWithRelationInput | AyarOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Ayars.
     */
    cursor?: AyarWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Ayars from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Ayars.
     */
    skip?: number
    distinct?: AyarScalarFieldEnum | AyarScalarFieldEnum[]
  }

  /**
   * Ayar create
   */
  export type AyarCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * The data needed to create a Ayar.
     */
    data: XOR<AyarCreateInput, AyarUncheckedCreateInput>
  }

  /**
   * Ayar createMany
   */
  export type AyarCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Ayars.
     */
    data: AyarCreateManyInput | AyarCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Ayar createManyAndReturn
   */
  export type AyarCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * The data used to create many Ayars.
     */
    data: AyarCreateManyInput | AyarCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Ayar update
   */
  export type AyarUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * The data needed to update a Ayar.
     */
    data: XOR<AyarUpdateInput, AyarUncheckedUpdateInput>
    /**
     * Choose, which Ayar to update.
     */
    where: AyarWhereUniqueInput
  }

  /**
   * Ayar updateMany
   */
  export type AyarUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Ayars.
     */
    data: XOR<AyarUpdateManyMutationInput, AyarUncheckedUpdateManyInput>
    /**
     * Filter which Ayars to update
     */
    where?: AyarWhereInput
    /**
     * Limit how many Ayars to update.
     */
    limit?: number
  }

  /**
   * Ayar updateManyAndReturn
   */
  export type AyarUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * The data used to update Ayars.
     */
    data: XOR<AyarUpdateManyMutationInput, AyarUncheckedUpdateManyInput>
    /**
     * Filter which Ayars to update
     */
    where?: AyarWhereInput
    /**
     * Limit how many Ayars to update.
     */
    limit?: number
  }

  /**
   * Ayar upsert
   */
  export type AyarUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * The filter to search for the Ayar to update in case it exists.
     */
    where: AyarWhereUniqueInput
    /**
     * In case the Ayar found by the `where` argument doesn't exist, create a new Ayar with this data.
     */
    create: XOR<AyarCreateInput, AyarUncheckedCreateInput>
    /**
     * In case the Ayar was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AyarUpdateInput, AyarUncheckedUpdateInput>
  }

  /**
   * Ayar delete
   */
  export type AyarDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
    /**
     * Filter which Ayar to delete.
     */
    where: AyarWhereUniqueInput
  }

  /**
   * Ayar deleteMany
   */
  export type AyarDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Ayars to delete
     */
    where?: AyarWhereInput
    /**
     * Limit how many Ayars to delete.
     */
    limit?: number
  }

  /**
   * Ayar without action
   */
  export type AyarDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Ayar
     */
    select?: AyarSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Ayar
     */
    omit?: AyarOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const CariScalarFieldEnum: {
    id: 'id',
    isim: 'isim',
    telefon: 'telefon',
    email: 'email',
    adres: 'adres',
    guncellemeTarihi: 'guncellemeTarihi'
  };

  export type CariScalarFieldEnum = (typeof CariScalarFieldEnum)[keyof typeof CariScalarFieldEnum]


  export const KategoriScalarFieldEnum: {
    id: 'id',
    isim: 'isim',
    tip: 'tip'
  };

  export type KategoriScalarFieldEnum = (typeof KategoriScalarFieldEnum)[keyof typeof KategoriScalarFieldEnum]


  export const IslemScalarFieldEnum: {
    id: 'id',
    cariId: 'cariId',
    kategoriId: 'kategoriId',
    tutar: 'tutar',
    tarih: 'tarih',
    aciklama: 'aciklama',
    etiketler: 'etiketler',
    isDeleted: 'isDeleted',
    gecmis: 'gecmis'
  };

  export type IslemScalarFieldEnum = (typeof IslemScalarFieldEnum)[keyof typeof IslemScalarFieldEnum]


  export const AyarScalarFieldEnum: {
    id: 'id',
    anahtar: 'anahtar',
    deger: 'deger'
  };

  export type AyarScalarFieldEnum = (typeof AyarScalarFieldEnum)[keyof typeof AyarScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'IslemTipi'
   */
  export type EnumIslemTipiFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IslemTipi'>
    


  /**
   * Reference to a field of type 'IslemTipi[]'
   */
  export type ListEnumIslemTipiFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'IslemTipi[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    
  /**
   * Deep Input Types
   */


  export type CariWhereInput = {
    AND?: CariWhereInput | CariWhereInput[]
    OR?: CariWhereInput[]
    NOT?: CariWhereInput | CariWhereInput[]
    id?: IntFilter<"Cari"> | number
    isim?: StringFilter<"Cari"> | string
    telefon?: StringNullableFilter<"Cari"> | string | null
    email?: StringNullableFilter<"Cari"> | string | null
    adres?: StringNullableFilter<"Cari"> | string | null
    guncellemeTarihi?: DateTimeFilter<"Cari"> | Date | string
    islemler?: IslemListRelationFilter
  }

  export type CariOrderByWithRelationInput = {
    id?: SortOrder
    isim?: SortOrder
    telefon?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    adres?: SortOrderInput | SortOrder
    guncellemeTarihi?: SortOrder
    islemler?: IslemOrderByRelationAggregateInput
  }

  export type CariWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CariWhereInput | CariWhereInput[]
    OR?: CariWhereInput[]
    NOT?: CariWhereInput | CariWhereInput[]
    isim?: StringFilter<"Cari"> | string
    telefon?: StringNullableFilter<"Cari"> | string | null
    email?: StringNullableFilter<"Cari"> | string | null
    adres?: StringNullableFilter<"Cari"> | string | null
    guncellemeTarihi?: DateTimeFilter<"Cari"> | Date | string
    islemler?: IslemListRelationFilter
  }, "id">

  export type CariOrderByWithAggregationInput = {
    id?: SortOrder
    isim?: SortOrder
    telefon?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    adres?: SortOrderInput | SortOrder
    guncellemeTarihi?: SortOrder
    _count?: CariCountOrderByAggregateInput
    _avg?: CariAvgOrderByAggregateInput
    _max?: CariMaxOrderByAggregateInput
    _min?: CariMinOrderByAggregateInput
    _sum?: CariSumOrderByAggregateInput
  }

  export type CariScalarWhereWithAggregatesInput = {
    AND?: CariScalarWhereWithAggregatesInput | CariScalarWhereWithAggregatesInput[]
    OR?: CariScalarWhereWithAggregatesInput[]
    NOT?: CariScalarWhereWithAggregatesInput | CariScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Cari"> | number
    isim?: StringWithAggregatesFilter<"Cari"> | string
    telefon?: StringNullableWithAggregatesFilter<"Cari"> | string | null
    email?: StringNullableWithAggregatesFilter<"Cari"> | string | null
    adres?: StringNullableWithAggregatesFilter<"Cari"> | string | null
    guncellemeTarihi?: DateTimeWithAggregatesFilter<"Cari"> | Date | string
  }

  export type KategoriWhereInput = {
    AND?: KategoriWhereInput | KategoriWhereInput[]
    OR?: KategoriWhereInput[]
    NOT?: KategoriWhereInput | KategoriWhereInput[]
    id?: IntFilter<"Kategori"> | number
    isim?: StringFilter<"Kategori"> | string
    tip?: EnumIslemTipiFilter<"Kategori"> | $Enums.IslemTipi
    islemler?: IslemListRelationFilter
  }

  export type KategoriOrderByWithRelationInput = {
    id?: SortOrder
    isim?: SortOrder
    tip?: SortOrder
    islemler?: IslemOrderByRelationAggregateInput
  }

  export type KategoriWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: KategoriWhereInput | KategoriWhereInput[]
    OR?: KategoriWhereInput[]
    NOT?: KategoriWhereInput | KategoriWhereInput[]
    isim?: StringFilter<"Kategori"> | string
    tip?: EnumIslemTipiFilter<"Kategori"> | $Enums.IslemTipi
    islemler?: IslemListRelationFilter
  }, "id">

  export type KategoriOrderByWithAggregationInput = {
    id?: SortOrder
    isim?: SortOrder
    tip?: SortOrder
    _count?: KategoriCountOrderByAggregateInput
    _avg?: KategoriAvgOrderByAggregateInput
    _max?: KategoriMaxOrderByAggregateInput
    _min?: KategoriMinOrderByAggregateInput
    _sum?: KategoriSumOrderByAggregateInput
  }

  export type KategoriScalarWhereWithAggregatesInput = {
    AND?: KategoriScalarWhereWithAggregatesInput | KategoriScalarWhereWithAggregatesInput[]
    OR?: KategoriScalarWhereWithAggregatesInput[]
    NOT?: KategoriScalarWhereWithAggregatesInput | KategoriScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Kategori"> | number
    isim?: StringWithAggregatesFilter<"Kategori"> | string
    tip?: EnumIslemTipiWithAggregatesFilter<"Kategori"> | $Enums.IslemTipi
  }

  export type IslemWhereInput = {
    AND?: IslemWhereInput | IslemWhereInput[]
    OR?: IslemWhereInput[]
    NOT?: IslemWhereInput | IslemWhereInput[]
    id?: IntFilter<"Islem"> | number
    cariId?: IntNullableFilter<"Islem"> | number | null
    kategoriId?: IntFilter<"Islem"> | number
    tutar?: FloatFilter<"Islem"> | number
    tarih?: DateTimeFilter<"Islem"> | Date | string
    aciklama?: StringNullableFilter<"Islem"> | string | null
    etiketler?: JsonFilter<"Islem">
    isDeleted?: BoolFilter<"Islem"> | boolean
    gecmis?: JsonFilter<"Islem">
    cari?: XOR<CariNullableScalarRelationFilter, CariWhereInput> | null
    kategori?: XOR<KategoriScalarRelationFilter, KategoriWhereInput>
  }

  export type IslemOrderByWithRelationInput = {
    id?: SortOrder
    cariId?: SortOrderInput | SortOrder
    kategoriId?: SortOrder
    tutar?: SortOrder
    tarih?: SortOrder
    aciklama?: SortOrderInput | SortOrder
    etiketler?: SortOrder
    isDeleted?: SortOrder
    gecmis?: SortOrder
    cari?: CariOrderByWithRelationInput
    kategori?: KategoriOrderByWithRelationInput
  }

  export type IslemWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: IslemWhereInput | IslemWhereInput[]
    OR?: IslemWhereInput[]
    NOT?: IslemWhereInput | IslemWhereInput[]
    cariId?: IntNullableFilter<"Islem"> | number | null
    kategoriId?: IntFilter<"Islem"> | number
    tutar?: FloatFilter<"Islem"> | number
    tarih?: DateTimeFilter<"Islem"> | Date | string
    aciklama?: StringNullableFilter<"Islem"> | string | null
    etiketler?: JsonFilter<"Islem">
    isDeleted?: BoolFilter<"Islem"> | boolean
    gecmis?: JsonFilter<"Islem">
    cari?: XOR<CariNullableScalarRelationFilter, CariWhereInput> | null
    kategori?: XOR<KategoriScalarRelationFilter, KategoriWhereInput>
  }, "id">

  export type IslemOrderByWithAggregationInput = {
    id?: SortOrder
    cariId?: SortOrderInput | SortOrder
    kategoriId?: SortOrder
    tutar?: SortOrder
    tarih?: SortOrder
    aciklama?: SortOrderInput | SortOrder
    etiketler?: SortOrder
    isDeleted?: SortOrder
    gecmis?: SortOrder
    _count?: IslemCountOrderByAggregateInput
    _avg?: IslemAvgOrderByAggregateInput
    _max?: IslemMaxOrderByAggregateInput
    _min?: IslemMinOrderByAggregateInput
    _sum?: IslemSumOrderByAggregateInput
  }

  export type IslemScalarWhereWithAggregatesInput = {
    AND?: IslemScalarWhereWithAggregatesInput | IslemScalarWhereWithAggregatesInput[]
    OR?: IslemScalarWhereWithAggregatesInput[]
    NOT?: IslemScalarWhereWithAggregatesInput | IslemScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Islem"> | number
    cariId?: IntNullableWithAggregatesFilter<"Islem"> | number | null
    kategoriId?: IntWithAggregatesFilter<"Islem"> | number
    tutar?: FloatWithAggregatesFilter<"Islem"> | number
    tarih?: DateTimeWithAggregatesFilter<"Islem"> | Date | string
    aciklama?: StringNullableWithAggregatesFilter<"Islem"> | string | null
    etiketler?: JsonWithAggregatesFilter<"Islem">
    isDeleted?: BoolWithAggregatesFilter<"Islem"> | boolean
    gecmis?: JsonWithAggregatesFilter<"Islem">
  }

  export type AyarWhereInput = {
    AND?: AyarWhereInput | AyarWhereInput[]
    OR?: AyarWhereInput[]
    NOT?: AyarWhereInput | AyarWhereInput[]
    id?: IntFilter<"Ayar"> | number
    anahtar?: StringFilter<"Ayar"> | string
    deger?: StringFilter<"Ayar"> | string
  }

  export type AyarOrderByWithRelationInput = {
    id?: SortOrder
    anahtar?: SortOrder
    deger?: SortOrder
  }

  export type AyarWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    anahtar?: string
    AND?: AyarWhereInput | AyarWhereInput[]
    OR?: AyarWhereInput[]
    NOT?: AyarWhereInput | AyarWhereInput[]
    deger?: StringFilter<"Ayar"> | string
  }, "id" | "anahtar">

  export type AyarOrderByWithAggregationInput = {
    id?: SortOrder
    anahtar?: SortOrder
    deger?: SortOrder
    _count?: AyarCountOrderByAggregateInput
    _avg?: AyarAvgOrderByAggregateInput
    _max?: AyarMaxOrderByAggregateInput
    _min?: AyarMinOrderByAggregateInput
    _sum?: AyarSumOrderByAggregateInput
  }

  export type AyarScalarWhereWithAggregatesInput = {
    AND?: AyarScalarWhereWithAggregatesInput | AyarScalarWhereWithAggregatesInput[]
    OR?: AyarScalarWhereWithAggregatesInput[]
    NOT?: AyarScalarWhereWithAggregatesInput | AyarScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Ayar"> | number
    anahtar?: StringWithAggregatesFilter<"Ayar"> | string
    deger?: StringWithAggregatesFilter<"Ayar"> | string
  }

  export type CariCreateInput = {
    isim: string
    telefon?: string | null
    email?: string | null
    adres?: string | null
    guncellemeTarihi?: Date | string
    islemler?: IslemCreateNestedManyWithoutCariInput
  }

  export type CariUncheckedCreateInput = {
    id?: number
    isim: string
    telefon?: string | null
    email?: string | null
    adres?: string | null
    guncellemeTarihi?: Date | string
    islemler?: IslemUncheckedCreateNestedManyWithoutCariInput
  }

  export type CariUpdateInput = {
    isim?: StringFieldUpdateOperationsInput | string
    telefon?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    adres?: NullableStringFieldUpdateOperationsInput | string | null
    guncellemeTarihi?: DateTimeFieldUpdateOperationsInput | Date | string
    islemler?: IslemUpdateManyWithoutCariNestedInput
  }

  export type CariUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    isim?: StringFieldUpdateOperationsInput | string
    telefon?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    adres?: NullableStringFieldUpdateOperationsInput | string | null
    guncellemeTarihi?: DateTimeFieldUpdateOperationsInput | Date | string
    islemler?: IslemUncheckedUpdateManyWithoutCariNestedInput
  }

  export type CariCreateManyInput = {
    id?: number
    isim: string
    telefon?: string | null
    email?: string | null
    adres?: string | null
    guncellemeTarihi?: Date | string
  }

  export type CariUpdateManyMutationInput = {
    isim?: StringFieldUpdateOperationsInput | string
    telefon?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    adres?: NullableStringFieldUpdateOperationsInput | string | null
    guncellemeTarihi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CariUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    isim?: StringFieldUpdateOperationsInput | string
    telefon?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    adres?: NullableStringFieldUpdateOperationsInput | string | null
    guncellemeTarihi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KategoriCreateInput = {
    isim: string
    tip: $Enums.IslemTipi
    islemler?: IslemCreateNestedManyWithoutKategoriInput
  }

  export type KategoriUncheckedCreateInput = {
    id?: number
    isim: string
    tip: $Enums.IslemTipi
    islemler?: IslemUncheckedCreateNestedManyWithoutKategoriInput
  }

  export type KategoriUpdateInput = {
    isim?: StringFieldUpdateOperationsInput | string
    tip?: EnumIslemTipiFieldUpdateOperationsInput | $Enums.IslemTipi
    islemler?: IslemUpdateManyWithoutKategoriNestedInput
  }

  export type KategoriUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    isim?: StringFieldUpdateOperationsInput | string
    tip?: EnumIslemTipiFieldUpdateOperationsInput | $Enums.IslemTipi
    islemler?: IslemUncheckedUpdateManyWithoutKategoriNestedInput
  }

  export type KategoriCreateManyInput = {
    id?: number
    isim: string
    tip: $Enums.IslemTipi
  }

  export type KategoriUpdateManyMutationInput = {
    isim?: StringFieldUpdateOperationsInput | string
    tip?: EnumIslemTipiFieldUpdateOperationsInput | $Enums.IslemTipi
  }

  export type KategoriUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    isim?: StringFieldUpdateOperationsInput | string
    tip?: EnumIslemTipiFieldUpdateOperationsInput | $Enums.IslemTipi
  }

  export type IslemCreateInput = {
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
    cari?: CariCreateNestedOneWithoutIslemlerInput
    kategori: KategoriCreateNestedOneWithoutIslemlerInput
  }

  export type IslemUncheckedCreateInput = {
    id?: number
    cariId?: number | null
    kategoriId: number
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemUpdateInput = {
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
    cari?: CariUpdateOneWithoutIslemlerNestedInput
    kategori?: KategoriUpdateOneRequiredWithoutIslemlerNestedInput
  }

  export type IslemUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    cariId?: NullableIntFieldUpdateOperationsInput | number | null
    kategoriId?: IntFieldUpdateOperationsInput | number
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemCreateManyInput = {
    id?: number
    cariId?: number | null
    kategoriId: number
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemUpdateManyMutationInput = {
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    cariId?: NullableIntFieldUpdateOperationsInput | number | null
    kategoriId?: IntFieldUpdateOperationsInput | number
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type AyarCreateInput = {
    anahtar: string
    deger: string
  }

  export type AyarUncheckedCreateInput = {
    id?: number
    anahtar: string
    deger: string
  }

  export type AyarUpdateInput = {
    anahtar?: StringFieldUpdateOperationsInput | string
    deger?: StringFieldUpdateOperationsInput | string
  }

  export type AyarUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    anahtar?: StringFieldUpdateOperationsInput | string
    deger?: StringFieldUpdateOperationsInput | string
  }

  export type AyarCreateManyInput = {
    id?: number
    anahtar: string
    deger: string
  }

  export type AyarUpdateManyMutationInput = {
    anahtar?: StringFieldUpdateOperationsInput | string
    deger?: StringFieldUpdateOperationsInput | string
  }

  export type AyarUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    anahtar?: StringFieldUpdateOperationsInput | string
    deger?: StringFieldUpdateOperationsInput | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type IslemListRelationFilter = {
    every?: IslemWhereInput
    some?: IslemWhereInput
    none?: IslemWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type IslemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CariCountOrderByAggregateInput = {
    id?: SortOrder
    isim?: SortOrder
    telefon?: SortOrder
    email?: SortOrder
    adres?: SortOrder
    guncellemeTarihi?: SortOrder
  }

  export type CariAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CariMaxOrderByAggregateInput = {
    id?: SortOrder
    isim?: SortOrder
    telefon?: SortOrder
    email?: SortOrder
    adres?: SortOrder
    guncellemeTarihi?: SortOrder
  }

  export type CariMinOrderByAggregateInput = {
    id?: SortOrder
    isim?: SortOrder
    telefon?: SortOrder
    email?: SortOrder
    adres?: SortOrder
    guncellemeTarihi?: SortOrder
  }

  export type CariSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumIslemTipiFilter<$PrismaModel = never> = {
    equals?: $Enums.IslemTipi | EnumIslemTipiFieldRefInput<$PrismaModel>
    in?: $Enums.IslemTipi[] | ListEnumIslemTipiFieldRefInput<$PrismaModel>
    notIn?: $Enums.IslemTipi[] | ListEnumIslemTipiFieldRefInput<$PrismaModel>
    not?: NestedEnumIslemTipiFilter<$PrismaModel> | $Enums.IslemTipi
  }

  export type KategoriCountOrderByAggregateInput = {
    id?: SortOrder
    isim?: SortOrder
    tip?: SortOrder
  }

  export type KategoriAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type KategoriMaxOrderByAggregateInput = {
    id?: SortOrder
    isim?: SortOrder
    tip?: SortOrder
  }

  export type KategoriMinOrderByAggregateInput = {
    id?: SortOrder
    isim?: SortOrder
    tip?: SortOrder
  }

  export type KategoriSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type EnumIslemTipiWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IslemTipi | EnumIslemTipiFieldRefInput<$PrismaModel>
    in?: $Enums.IslemTipi[] | ListEnumIslemTipiFieldRefInput<$PrismaModel>
    notIn?: $Enums.IslemTipi[] | ListEnumIslemTipiFieldRefInput<$PrismaModel>
    not?: NestedEnumIslemTipiWithAggregatesFilter<$PrismaModel> | $Enums.IslemTipi
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIslemTipiFilter<$PrismaModel>
    _max?: NestedEnumIslemTipiFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type CariNullableScalarRelationFilter = {
    is?: CariWhereInput | null
    isNot?: CariWhereInput | null
  }

  export type KategoriScalarRelationFilter = {
    is?: KategoriWhereInput
    isNot?: KategoriWhereInput
  }

  export type IslemCountOrderByAggregateInput = {
    id?: SortOrder
    cariId?: SortOrder
    kategoriId?: SortOrder
    tutar?: SortOrder
    tarih?: SortOrder
    aciklama?: SortOrder
    etiketler?: SortOrder
    isDeleted?: SortOrder
    gecmis?: SortOrder
  }

  export type IslemAvgOrderByAggregateInput = {
    id?: SortOrder
    cariId?: SortOrder
    kategoriId?: SortOrder
    tutar?: SortOrder
  }

  export type IslemMaxOrderByAggregateInput = {
    id?: SortOrder
    cariId?: SortOrder
    kategoriId?: SortOrder
    tutar?: SortOrder
    tarih?: SortOrder
    aciklama?: SortOrder
    isDeleted?: SortOrder
  }

  export type IslemMinOrderByAggregateInput = {
    id?: SortOrder
    cariId?: SortOrder
    kategoriId?: SortOrder
    tutar?: SortOrder
    tarih?: SortOrder
    aciklama?: SortOrder
    isDeleted?: SortOrder
  }

  export type IslemSumOrderByAggregateInput = {
    id?: SortOrder
    cariId?: SortOrder
    kategoriId?: SortOrder
    tutar?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type AyarCountOrderByAggregateInput = {
    id?: SortOrder
    anahtar?: SortOrder
    deger?: SortOrder
  }

  export type AyarAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type AyarMaxOrderByAggregateInput = {
    id?: SortOrder
    anahtar?: SortOrder
    deger?: SortOrder
  }

  export type AyarMinOrderByAggregateInput = {
    id?: SortOrder
    anahtar?: SortOrder
    deger?: SortOrder
  }

  export type AyarSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IslemCreateNestedManyWithoutCariInput = {
    create?: XOR<IslemCreateWithoutCariInput, IslemUncheckedCreateWithoutCariInput> | IslemCreateWithoutCariInput[] | IslemUncheckedCreateWithoutCariInput[]
    connectOrCreate?: IslemCreateOrConnectWithoutCariInput | IslemCreateOrConnectWithoutCariInput[]
    createMany?: IslemCreateManyCariInputEnvelope
    connect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
  }

  export type IslemUncheckedCreateNestedManyWithoutCariInput = {
    create?: XOR<IslemCreateWithoutCariInput, IslemUncheckedCreateWithoutCariInput> | IslemCreateWithoutCariInput[] | IslemUncheckedCreateWithoutCariInput[]
    connectOrCreate?: IslemCreateOrConnectWithoutCariInput | IslemCreateOrConnectWithoutCariInput[]
    createMany?: IslemCreateManyCariInputEnvelope
    connect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IslemUpdateManyWithoutCariNestedInput = {
    create?: XOR<IslemCreateWithoutCariInput, IslemUncheckedCreateWithoutCariInput> | IslemCreateWithoutCariInput[] | IslemUncheckedCreateWithoutCariInput[]
    connectOrCreate?: IslemCreateOrConnectWithoutCariInput | IslemCreateOrConnectWithoutCariInput[]
    upsert?: IslemUpsertWithWhereUniqueWithoutCariInput | IslemUpsertWithWhereUniqueWithoutCariInput[]
    createMany?: IslemCreateManyCariInputEnvelope
    set?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    disconnect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    delete?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    connect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    update?: IslemUpdateWithWhereUniqueWithoutCariInput | IslemUpdateWithWhereUniqueWithoutCariInput[]
    updateMany?: IslemUpdateManyWithWhereWithoutCariInput | IslemUpdateManyWithWhereWithoutCariInput[]
    deleteMany?: IslemScalarWhereInput | IslemScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type IslemUncheckedUpdateManyWithoutCariNestedInput = {
    create?: XOR<IslemCreateWithoutCariInput, IslemUncheckedCreateWithoutCariInput> | IslemCreateWithoutCariInput[] | IslemUncheckedCreateWithoutCariInput[]
    connectOrCreate?: IslemCreateOrConnectWithoutCariInput | IslemCreateOrConnectWithoutCariInput[]
    upsert?: IslemUpsertWithWhereUniqueWithoutCariInput | IslemUpsertWithWhereUniqueWithoutCariInput[]
    createMany?: IslemCreateManyCariInputEnvelope
    set?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    disconnect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    delete?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    connect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    update?: IslemUpdateWithWhereUniqueWithoutCariInput | IslemUpdateWithWhereUniqueWithoutCariInput[]
    updateMany?: IslemUpdateManyWithWhereWithoutCariInput | IslemUpdateManyWithWhereWithoutCariInput[]
    deleteMany?: IslemScalarWhereInput | IslemScalarWhereInput[]
  }

  export type IslemCreateNestedManyWithoutKategoriInput = {
    create?: XOR<IslemCreateWithoutKategoriInput, IslemUncheckedCreateWithoutKategoriInput> | IslemCreateWithoutKategoriInput[] | IslemUncheckedCreateWithoutKategoriInput[]
    connectOrCreate?: IslemCreateOrConnectWithoutKategoriInput | IslemCreateOrConnectWithoutKategoriInput[]
    createMany?: IslemCreateManyKategoriInputEnvelope
    connect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
  }

  export type IslemUncheckedCreateNestedManyWithoutKategoriInput = {
    create?: XOR<IslemCreateWithoutKategoriInput, IslemUncheckedCreateWithoutKategoriInput> | IslemCreateWithoutKategoriInput[] | IslemUncheckedCreateWithoutKategoriInput[]
    connectOrCreate?: IslemCreateOrConnectWithoutKategoriInput | IslemCreateOrConnectWithoutKategoriInput[]
    createMany?: IslemCreateManyKategoriInputEnvelope
    connect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
  }

  export type EnumIslemTipiFieldUpdateOperationsInput = {
    set?: $Enums.IslemTipi
  }

  export type IslemUpdateManyWithoutKategoriNestedInput = {
    create?: XOR<IslemCreateWithoutKategoriInput, IslemUncheckedCreateWithoutKategoriInput> | IslemCreateWithoutKategoriInput[] | IslemUncheckedCreateWithoutKategoriInput[]
    connectOrCreate?: IslemCreateOrConnectWithoutKategoriInput | IslemCreateOrConnectWithoutKategoriInput[]
    upsert?: IslemUpsertWithWhereUniqueWithoutKategoriInput | IslemUpsertWithWhereUniqueWithoutKategoriInput[]
    createMany?: IslemCreateManyKategoriInputEnvelope
    set?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    disconnect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    delete?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    connect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    update?: IslemUpdateWithWhereUniqueWithoutKategoriInput | IslemUpdateWithWhereUniqueWithoutKategoriInput[]
    updateMany?: IslemUpdateManyWithWhereWithoutKategoriInput | IslemUpdateManyWithWhereWithoutKategoriInput[]
    deleteMany?: IslemScalarWhereInput | IslemScalarWhereInput[]
  }

  export type IslemUncheckedUpdateManyWithoutKategoriNestedInput = {
    create?: XOR<IslemCreateWithoutKategoriInput, IslemUncheckedCreateWithoutKategoriInput> | IslemCreateWithoutKategoriInput[] | IslemUncheckedCreateWithoutKategoriInput[]
    connectOrCreate?: IslemCreateOrConnectWithoutKategoriInput | IslemCreateOrConnectWithoutKategoriInput[]
    upsert?: IslemUpsertWithWhereUniqueWithoutKategoriInput | IslemUpsertWithWhereUniqueWithoutKategoriInput[]
    createMany?: IslemCreateManyKategoriInputEnvelope
    set?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    disconnect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    delete?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    connect?: IslemWhereUniqueInput | IslemWhereUniqueInput[]
    update?: IslemUpdateWithWhereUniqueWithoutKategoriInput | IslemUpdateWithWhereUniqueWithoutKategoriInput[]
    updateMany?: IslemUpdateManyWithWhereWithoutKategoriInput | IslemUpdateManyWithWhereWithoutKategoriInput[]
    deleteMany?: IslemScalarWhereInput | IslemScalarWhereInput[]
  }

  export type CariCreateNestedOneWithoutIslemlerInput = {
    create?: XOR<CariCreateWithoutIslemlerInput, CariUncheckedCreateWithoutIslemlerInput>
    connectOrCreate?: CariCreateOrConnectWithoutIslemlerInput
    connect?: CariWhereUniqueInput
  }

  export type KategoriCreateNestedOneWithoutIslemlerInput = {
    create?: XOR<KategoriCreateWithoutIslemlerInput, KategoriUncheckedCreateWithoutIslemlerInput>
    connectOrCreate?: KategoriCreateOrConnectWithoutIslemlerInput
    connect?: KategoriWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type CariUpdateOneWithoutIslemlerNestedInput = {
    create?: XOR<CariCreateWithoutIslemlerInput, CariUncheckedCreateWithoutIslemlerInput>
    connectOrCreate?: CariCreateOrConnectWithoutIslemlerInput
    upsert?: CariUpsertWithoutIslemlerInput
    disconnect?: CariWhereInput | boolean
    delete?: CariWhereInput | boolean
    connect?: CariWhereUniqueInput
    update?: XOR<XOR<CariUpdateToOneWithWhereWithoutIslemlerInput, CariUpdateWithoutIslemlerInput>, CariUncheckedUpdateWithoutIslemlerInput>
  }

  export type KategoriUpdateOneRequiredWithoutIslemlerNestedInput = {
    create?: XOR<KategoriCreateWithoutIslemlerInput, KategoriUncheckedCreateWithoutIslemlerInput>
    connectOrCreate?: KategoriCreateOrConnectWithoutIslemlerInput
    upsert?: KategoriUpsertWithoutIslemlerInput
    connect?: KategoriWhereUniqueInput
    update?: XOR<XOR<KategoriUpdateToOneWithWhereWithoutIslemlerInput, KategoriUpdateWithoutIslemlerInput>, KategoriUncheckedUpdateWithoutIslemlerInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumIslemTipiFilter<$PrismaModel = never> = {
    equals?: $Enums.IslemTipi | EnumIslemTipiFieldRefInput<$PrismaModel>
    in?: $Enums.IslemTipi[] | ListEnumIslemTipiFieldRefInput<$PrismaModel>
    notIn?: $Enums.IslemTipi[] | ListEnumIslemTipiFieldRefInput<$PrismaModel>
    not?: NestedEnumIslemTipiFilter<$PrismaModel> | $Enums.IslemTipi
  }

  export type NestedEnumIslemTipiWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.IslemTipi | EnumIslemTipiFieldRefInput<$PrismaModel>
    in?: $Enums.IslemTipi[] | ListEnumIslemTipiFieldRefInput<$PrismaModel>
    notIn?: $Enums.IslemTipi[] | ListEnumIslemTipiFieldRefInput<$PrismaModel>
    not?: NestedEnumIslemTipiWithAggregatesFilter<$PrismaModel> | $Enums.IslemTipi
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumIslemTipiFilter<$PrismaModel>
    _max?: NestedEnumIslemTipiFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type IslemCreateWithoutCariInput = {
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
    kategori: KategoriCreateNestedOneWithoutIslemlerInput
  }

  export type IslemUncheckedCreateWithoutCariInput = {
    id?: number
    kategoriId: number
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemCreateOrConnectWithoutCariInput = {
    where: IslemWhereUniqueInput
    create: XOR<IslemCreateWithoutCariInput, IslemUncheckedCreateWithoutCariInput>
  }

  export type IslemCreateManyCariInputEnvelope = {
    data: IslemCreateManyCariInput | IslemCreateManyCariInput[]
    skipDuplicates?: boolean
  }

  export type IslemUpsertWithWhereUniqueWithoutCariInput = {
    where: IslemWhereUniqueInput
    update: XOR<IslemUpdateWithoutCariInput, IslemUncheckedUpdateWithoutCariInput>
    create: XOR<IslemCreateWithoutCariInput, IslemUncheckedCreateWithoutCariInput>
  }

  export type IslemUpdateWithWhereUniqueWithoutCariInput = {
    where: IslemWhereUniqueInput
    data: XOR<IslemUpdateWithoutCariInput, IslemUncheckedUpdateWithoutCariInput>
  }

  export type IslemUpdateManyWithWhereWithoutCariInput = {
    where: IslemScalarWhereInput
    data: XOR<IslemUpdateManyMutationInput, IslemUncheckedUpdateManyWithoutCariInput>
  }

  export type IslemScalarWhereInput = {
    AND?: IslemScalarWhereInput | IslemScalarWhereInput[]
    OR?: IslemScalarWhereInput[]
    NOT?: IslemScalarWhereInput | IslemScalarWhereInput[]
    id?: IntFilter<"Islem"> | number
    cariId?: IntNullableFilter<"Islem"> | number | null
    kategoriId?: IntFilter<"Islem"> | number
    tutar?: FloatFilter<"Islem"> | number
    tarih?: DateTimeFilter<"Islem"> | Date | string
    aciklama?: StringNullableFilter<"Islem"> | string | null
    etiketler?: JsonFilter<"Islem">
    isDeleted?: BoolFilter<"Islem"> | boolean
    gecmis?: JsonFilter<"Islem">
  }

  export type IslemCreateWithoutKategoriInput = {
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
    cari?: CariCreateNestedOneWithoutIslemlerInput
  }

  export type IslemUncheckedCreateWithoutKategoriInput = {
    id?: number
    cariId?: number | null
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemCreateOrConnectWithoutKategoriInput = {
    where: IslemWhereUniqueInput
    create: XOR<IslemCreateWithoutKategoriInput, IslemUncheckedCreateWithoutKategoriInput>
  }

  export type IslemCreateManyKategoriInputEnvelope = {
    data: IslemCreateManyKategoriInput | IslemCreateManyKategoriInput[]
    skipDuplicates?: boolean
  }

  export type IslemUpsertWithWhereUniqueWithoutKategoriInput = {
    where: IslemWhereUniqueInput
    update: XOR<IslemUpdateWithoutKategoriInput, IslemUncheckedUpdateWithoutKategoriInput>
    create: XOR<IslemCreateWithoutKategoriInput, IslemUncheckedCreateWithoutKategoriInput>
  }

  export type IslemUpdateWithWhereUniqueWithoutKategoriInput = {
    where: IslemWhereUniqueInput
    data: XOR<IslemUpdateWithoutKategoriInput, IslemUncheckedUpdateWithoutKategoriInput>
  }

  export type IslemUpdateManyWithWhereWithoutKategoriInput = {
    where: IslemScalarWhereInput
    data: XOR<IslemUpdateManyMutationInput, IslemUncheckedUpdateManyWithoutKategoriInput>
  }

  export type CariCreateWithoutIslemlerInput = {
    isim: string
    telefon?: string | null
    email?: string | null
    adres?: string | null
    guncellemeTarihi?: Date | string
  }

  export type CariUncheckedCreateWithoutIslemlerInput = {
    id?: number
    isim: string
    telefon?: string | null
    email?: string | null
    adres?: string | null
    guncellemeTarihi?: Date | string
  }

  export type CariCreateOrConnectWithoutIslemlerInput = {
    where: CariWhereUniqueInput
    create: XOR<CariCreateWithoutIslemlerInput, CariUncheckedCreateWithoutIslemlerInput>
  }

  export type KategoriCreateWithoutIslemlerInput = {
    isim: string
    tip: $Enums.IslemTipi
  }

  export type KategoriUncheckedCreateWithoutIslemlerInput = {
    id?: number
    isim: string
    tip: $Enums.IslemTipi
  }

  export type KategoriCreateOrConnectWithoutIslemlerInput = {
    where: KategoriWhereUniqueInput
    create: XOR<KategoriCreateWithoutIslemlerInput, KategoriUncheckedCreateWithoutIslemlerInput>
  }

  export type CariUpsertWithoutIslemlerInput = {
    update: XOR<CariUpdateWithoutIslemlerInput, CariUncheckedUpdateWithoutIslemlerInput>
    create: XOR<CariCreateWithoutIslemlerInput, CariUncheckedCreateWithoutIslemlerInput>
    where?: CariWhereInput
  }

  export type CariUpdateToOneWithWhereWithoutIslemlerInput = {
    where?: CariWhereInput
    data: XOR<CariUpdateWithoutIslemlerInput, CariUncheckedUpdateWithoutIslemlerInput>
  }

  export type CariUpdateWithoutIslemlerInput = {
    isim?: StringFieldUpdateOperationsInput | string
    telefon?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    adres?: NullableStringFieldUpdateOperationsInput | string | null
    guncellemeTarihi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CariUncheckedUpdateWithoutIslemlerInput = {
    id?: IntFieldUpdateOperationsInput | number
    isim?: StringFieldUpdateOperationsInput | string
    telefon?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    adres?: NullableStringFieldUpdateOperationsInput | string | null
    guncellemeTarihi?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KategoriUpsertWithoutIslemlerInput = {
    update: XOR<KategoriUpdateWithoutIslemlerInput, KategoriUncheckedUpdateWithoutIslemlerInput>
    create: XOR<KategoriCreateWithoutIslemlerInput, KategoriUncheckedCreateWithoutIslemlerInput>
    where?: KategoriWhereInput
  }

  export type KategoriUpdateToOneWithWhereWithoutIslemlerInput = {
    where?: KategoriWhereInput
    data: XOR<KategoriUpdateWithoutIslemlerInput, KategoriUncheckedUpdateWithoutIslemlerInput>
  }

  export type KategoriUpdateWithoutIslemlerInput = {
    isim?: StringFieldUpdateOperationsInput | string
    tip?: EnumIslemTipiFieldUpdateOperationsInput | $Enums.IslemTipi
  }

  export type KategoriUncheckedUpdateWithoutIslemlerInput = {
    id?: IntFieldUpdateOperationsInput | number
    isim?: StringFieldUpdateOperationsInput | string
    tip?: EnumIslemTipiFieldUpdateOperationsInput | $Enums.IslemTipi
  }

  export type IslemCreateManyCariInput = {
    id?: number
    kategoriId: number
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemUpdateWithoutCariInput = {
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
    kategori?: KategoriUpdateOneRequiredWithoutIslemlerNestedInput
  }

  export type IslemUncheckedUpdateWithoutCariInput = {
    id?: IntFieldUpdateOperationsInput | number
    kategoriId?: IntFieldUpdateOperationsInput | number
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemUncheckedUpdateManyWithoutCariInput = {
    id?: IntFieldUpdateOperationsInput | number
    kategoriId?: IntFieldUpdateOperationsInput | number
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemCreateManyKategoriInput = {
    id?: number
    cariId?: number | null
    tutar: number
    tarih: Date | string
    aciklama?: string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemUpdateWithoutKategoriInput = {
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
    cari?: CariUpdateOneWithoutIslemlerNestedInput
  }

  export type IslemUncheckedUpdateWithoutKategoriInput = {
    id?: IntFieldUpdateOperationsInput | number
    cariId?: NullableIntFieldUpdateOperationsInput | number | null
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }

  export type IslemUncheckedUpdateManyWithoutKategoriInput = {
    id?: IntFieldUpdateOperationsInput | number
    cariId?: NullableIntFieldUpdateOperationsInput | number | null
    tutar?: FloatFieldUpdateOperationsInput | number
    tarih?: DateTimeFieldUpdateOperationsInput | Date | string
    aciklama?: NullableStringFieldUpdateOperationsInput | string | null
    etiketler?: JsonNullValueInput | InputJsonValue
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    gecmis?: JsonNullValueInput | InputJsonValue
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}