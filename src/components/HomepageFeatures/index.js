import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import styles from './styles.module.css';

// 首页卡片的标题、描述与分区文案都通过 Docusaurus i18n 的 translate() 读取当前语言词条：
// - message 为默认语言（英文）文案；
// - 其它语言的译文维护在 i18n/<locale>/code.json，id 命名规则见下方 translate({id, message})。
// 每条知识点：
// - to：详情页路径（各语言共用同一路径，Docusaurus 会按当前 locale 自动加前缀）
// - title / desc 默认文案与文档侧边栏的 sidebar_label 保持一致
const knowledge = [
  {
    id: "kotlin",
    title: translate({
      id: "homepage.section.kotlin.title",
      message: "Kotlin Basics",
    }),
    subtitle: translate({
      id: "homepage.section.kotlin.subtitle",
      message: "Syntax, type system, collections, coroutines, and engineering practices",
    }),
    items: [
      {
        to: "/docs/kotlin/val-var-immutability",
        title: translate({
          id: "homepage.card.kotlin/val-var-immutability.title",
          message: "val / var & Immutability",
        }),
        desc: translate({
          id: "homepage.card.kotlin/val-var-immutability.desc",
          message: "Prefer val; use var only when mutation is truly needed to keep state easy to reason about",
        }),
      },
      {
        to: "/docs/kotlin/type-inference",
        title: translate({
          id: "homepage.card.kotlin/type-inference.title",
          message: "Type Inference & Explicit Types",
        }),
        desc: translate({
          id: "homepage.card.kotlin/type-inference.desc",
          message: "Locals can rely on inference; public APIs should declare explicit return types",
        }),
      },
      {
        to: "/docs/kotlin/string-templates",
        title: translate({
          id: "homepage.card.kotlin/string-templates.title",
          message: "String Templates & Raw Strings",
        }),
        desc: translate({
          id: "homepage.card.kotlin/string-templates.desc",
          message: "$name / ${expr}; \"\"\" multiline text with trimIndent()",
        }),
      },
      {
        to: "/docs/kotlin/null-safety",
        title: translate({
          id: "homepage.card.kotlin/null-safety.title",
          message: "Null Safety",
        }),
        desc: translate({
          id: "homepage.card.kotlin/null-safety.desc",
          message: "Nullable type T?, safe call ?., Elvis ?:, let fallback; avoid !!",
        }),
      },
      {
        to: "/docs/kotlin/smart-cast",
        title: translate({
          id: "homepage.card.kotlin/smart-cast.title",
          message: "Smart Casts",
        }),
        desc: translate({
          id: "homepage.card.kotlin/smart-cast.desc",
          message: "Automatic cast after is checks; works for val properties and local variables",
        }),
      },
      {
        to: "/docs/kotlin/type-check-and-cast",
        title: translate({
          id: "homepage.card.kotlin/type-check-and-cast.title",
          message: "Type Checks & Casts",
        }),
        desc: translate({
          id: "homepage.card.kotlin/type-check-and-cast.desc",
          message: "is / !is, as / as? casts and the risk of unchecked casts",
        }),
      },
      {
        to: "/docs/kotlin/if-when-expressions",
        title: translate({
          id: "homepage.card.kotlin/if-when-expressions.title",
          message: "if / when Expressions",
        }),
        desc: translate({
          id: "homepage.card.kotlin/if-when-expressions.desc",
          message: "Both return values; when without an argument acts as a multi-branch condition",
        }),
      },
      {
        to: "/docs/kotlin/loops-and-ranges",
        title: translate({
          id: "homepage.card.kotlin/loops-and-ranges.title",
          message: "Loops & Ranges",
        }),
        desc: translate({
          id: "homepage.card.kotlin/loops-and-ranges.desc",
          message: "for-in, .. / until / downTo / step, repeat(n), withIndex()",
        }),
      },
      {
        to: "/docs/kotlin/function-advanced",
        title: translate({
          id: "homepage.card.kotlin/function-advanced.title",
          message: "Advanced Functions",
        }),
        desc: translate({
          id: "homepage.card.kotlin/function-advanced.desc",
          message: "Default and named arguments, single-expression functions, local functions",
        }),
      },
      {
        to: "/docs/kotlin/extension-functions",
        title: translate({
          id: "homepage.card.kotlin/extension-functions.title",
          message: "Extension Functions & Properties",
        }),
        desc: translate({
          id: "homepage.card.kotlin/extension-functions.desc",
          message: "Statically resolved and not overridable; use with care to avoid polluting call sites",
        }),
      },
      {
        to: "/docs/kotlin/higher-order-functions",
        title: translate({
          id: "homepage.card.kotlin/higher-order-functions.title",
          message: "Higher-Order Functions & Function Types",
        }),
        desc: translate({
          id: "homepage.card.kotlin/higher-order-functions.desc",
          message: "(Int) -> String, (A, B) -> C, the single-parameter it convention",
        }),
      },
      {
        to: "/docs/kotlin/inline-modifiers",
        title: translate({
          id: "homepage.card.kotlin/inline-modifiers.title",
          message: "inline / noinline / crossinline",
        }),
        desc: translate({
          id: "homepage.card.kotlin/inline-modifiers.desc",
          message: "Remove lambda overhead, control non-local returns, reified generics",
        }),
      },
      {
        to: "/docs/kotlin/jvm-interop-annotations",
        title: translate({
          id: "homepage.card.kotlin/jvm-interop-annotations.title",
          message: "JVM Interop Annotations",
        }),
        desc: translate({
          id: "homepage.card.kotlin/jvm-interop-annotations.desc",
          message: "@JvmStatic, @JvmField, @JvmOverloads, @JvmName",
        }),
      },
      {
        to: "/docs/kotlin/data-class",
        title: translate({
          id: "homepage.card.kotlin/data-class.title",
          message: "Data Classes",
        }),
        desc: translate({
          id: "homepage.card.kotlin/data-class.desc",
          message: "How copy, componentN, equals/hashCode/toString are generated",
        }),
      },
      {
        to: "/docs/kotlin/sealed-class",
        title: translate({
          id: "homepage.card.kotlin/sealed-class.title",
          message: "Sealed Classes & Interfaces",
        }),
        desc: translate({
          id: "homepage.card.kotlin/sealed-class.desc",
          message: "Restricted inheritance hierarchies that enable exhaustive when branches",
        }),
      },
      {
        to: "/docs/kotlin/enum-class",
        title: translate({
          id: "homepage.card.kotlin/enum-class.title",
          message: "Enum Classes",
        }),
        desc: translate({
          id: "homepage.card.kotlin/enum-class.desc",
          message: "Enums with properties and methods, values(), exhaustive when",
        }),
      },
      {
        to: "/docs/kotlin/object-companion",
        title: translate({
          id: "homepage.card.kotlin/object-companion.title",
          message: "Objects & Companion Objects",
        }),
        desc: translate({
          id: "homepage.card.kotlin/object-companion.desc",
          message: "Singleton objects, companion object, object expressions (anonymous objects)",
        }),
      },
      {
        to: "/docs/kotlin/class-constructors",
        title: translate({
          id: "homepage.card.kotlin/class-constructors.title",
          message: "Classes & Constructors",
        }),
        desc: translate({
          id: "homepage.card.kotlin/class-constructors.desc",
          message: "Primary/secondary constructors, init block order, property initialization order",
        }),
      },
      {
        to: "/docs/kotlin/inheritance-interface",
        title: translate({
          id: "homepage.card.kotlin/inheritance-interface.title",
          message: "Inheritance & Interfaces",
        }),
        desc: translate({
          id: "homepage.card.kotlin/inheritance-interface.desc",
          message: "open / final / abstract / override, interface default implementations, conflicts",
        }),
      },
      {
        to: "/docs/kotlin/visibility-modifiers",
        title: translate({
          id: "homepage.card.kotlin/visibility-modifiers.title",
          message: "Visibility Modifiers",
        }),
        desc: translate({
          id: "homepage.card.kotlin/visibility-modifiers.desc",
          message: "Where private, protected, internal (module-wide), and public apply",
        }),
      },
      {
        to: "/docs/kotlin/property-delegation",
        title: translate({
          id: "homepage.card.kotlin/property-delegation.title",
          message: "Property Delegation",
        }),
        desc: translate({
          id: "homepage.card.kotlin/property-delegation.desc",
          message: "by lazy, Delegates.observable / vetoable, ReadWriteProperty",
        }),
      },
      {
        to: "/docs/kotlin/class-delegation",
        title: translate({
          id: "homepage.card.kotlin/class-delegation.title",
          message: "Class Delegation by",
        }),
        desc: translate({
          id: "homepage.card.kotlin/class-delegation.desc",
          message: "Use delegation instead of inheritance for decorators and less boilerplate",
        }),
      },
      {
        to: "/docs/kotlin/scope-functions",
        title: translate({
          id: "homepage.card.kotlin/scope-functions.title",
          message: "Scope Functions",
        }),
        desc: translate({
          id: "homepage.card.kotlin/scope-functions.desc",
          message: "Receiver, return value, and typical use cases of let / run / with / apply / also",
        }),
      },
      {
        to: "/docs/kotlin/collection-operators",
        title: translate({
          id: "homepage.card.kotlin/collection-operators.title",
          message: "Collection Operations",
        }),
        desc: translate({
          id: "homepage.card.kotlin/collection-operators.desc",
          message: "map / filter / flatMap / groupBy / associate / partition / zip / windowed",
        }),
      },
      {
        to: "/docs/kotlin/aggregate-fold",
        title: translate({
          id: "homepage.card.kotlin/aggregate-fold.title",
          message: "Aggregation & Folding",
        }),
        desc: translate({
          id: "homepage.card.kotlin/aggregate-fold.desc",
          message: "fold / reduce / sumOf / maxByOrNull / sortedBy / distinctBy",
        }),
      },
      {
        to: "/docs/kotlin/sequences",
        title: translate({
          id: "homepage.card.kotlin/sequences.title",
          message: "Lazy Sequences",
        }),
        desc: translate({
          id: "homepage.card.kotlin/sequences.desc",
          message: "generateSequence, asSequence, avoid intermediate collections on large data",
        }),
      },
      {
        to: "/docs/kotlin/generics-variance",
        title: translate({
          id: "homepage.card.kotlin/generics-variance.title",
          message: "Generics & Variance",
        }),
        desc: translate({
          id: "homepage.card.kotlin/generics-variance.desc",
          message: "out / in, star projection *, multiple where constraints, reified generics",
        }),
      },
      {
        to: "/docs/kotlin/coroutine-basics",
        title: translate({
          id: "homepage.card.kotlin/coroutine-basics.title",
          message: "Coroutine Basics",
        }),
        desc: translate({
          id: "homepage.card.kotlin/coroutine-basics.desc",
          message: "suspend, CoroutineScope, launch / async, Job / Deferred",
        }),
      },
      {
        to: "/docs/kotlin/dispatchers",
        title: translate({
          id: "homepage.card.kotlin/dispatchers.title",
          message: "Dispatchers",
        }),
        desc: translate({
          id: "homepage.card.kotlin/dispatchers.desc",
          message: "Main / IO / Default, switching threads with withContext",
        }),
      },
      {
        to: "/docs/kotlin/structured-concurrency",
        title: translate({
          id: "homepage.card.kotlin/structured-concurrency.title",
          message: "Structured Concurrency",
        }),
        desc: translate({
          id: "homepage.card.kotlin/structured-concurrency.desc",
          message: "coroutineScope / supervisorScope, parent-child relationships, cancellation propagation",
        }),
      },
      {
        to: "/docs/kotlin/coroutine-exception-handling",
        title: translate({
          id: "homepage.card.kotlin/coroutine-exception-handling.title",
          message: "Coroutine Exception Handling",
        }),
        desc: translate({
          id: "homepage.card.kotlin/coroutine-exception-handling.desc",
          message: "CoroutineExceptionHandler, SupervisorJob, try/catch boundaries",
        }),
      },
      {
        to: "/docs/kotlin/flow-cold-stream",
        title: translate({
          id: "homepage.card.kotlin/flow-cold-stream.title",
          message: "Cold Flows",
        }),
        desc: translate({
          id: "homepage.card.kotlin/flow-cold-stream.desc",
          message: "flow {}, map / filter / debounce, collect / collectLatest",
        }),
      },
      {
        to: "/docs/kotlin/stateflow-sharedflow",
        title: translate({
          id: "homepage.card.kotlin/stateflow-sharedflow.title",
          message: "StateFlow / SharedFlow",
        }),
        desc: translate({
          id: "homepage.card.kotlin/stateflow-sharedflow.desc",
          message: "Hot flows, stateIn / shareIn, initial values and replay strategies",
        }),
      },
      {
        to: "/docs/kotlin/flow-backpressure",
        title: translate({
          id: "homepage.card.kotlin/flow-backpressure.title",
          message: "Flow Backpressure & Buffering",
        }),
        desc: translate({
          id: "homepage.card.kotlin/flow-backpressure.desc",
          message: "Semantic differences between buffer / conflate / collectLatest",
        }),
      },
      {
        to: "/docs/kotlin/channel-produce",
        title: translate({
          id: "homepage.card.kotlin/channel-produce.title",
          message: "Channel & produce",
        }),
        desc: translate({
          id: "homepage.card.kotlin/channel-produce.desc",
          message: "Producer-consumer, capacity strategies, trade-offs with Flow",
        }),
      },
      {
        to: "/docs/kotlin/operator-overloading",
        title: translate({
          id: "homepage.card.kotlin/operator-overloading.title",
          message: "Operator Overloading",
        }),
        desc: translate({
          id: "homepage.card.kotlin/operator-overloading.desc",
          message: "plus, get, invoke, contains, compareTo, componentN",
        }),
      },
      {
        to: "/docs/kotlin/destructuring",
        title: translate({
          id: "homepage.card.kotlin/destructuring.title",
          message: "Destructuring Declarations",
        }),
        desc: translate({
          id: "homepage.card.kotlin/destructuring.desc",
          message: "componentN, Pair / Triple, destructuring lambda parameters",
        }),
      },
      {
        to: "/docs/kotlin/infix-tailrec",
        title: translate({
          id: "homepage.card.kotlin/infix-tailrec.title",
          message: "infix & tailrec",
        }),
        desc: translate({
          id: "homepage.card.kotlin/infix-tailrec.desc",
          message: "Infix calls for readability; tail recursion optimization avoids stack overflow",
        }),
      },
      {
        to: "/docs/kotlin/value-class-typealias",
        title: translate({
          id: "homepage.card.kotlin/value-class-typealias.title",
          message: "Value Classes & Type Aliases",
        }),
        desc: translate({
          id: "homepage.card.kotlin/value-class-typealias.desc",
          message: "Zero-overhead wrappers with value class, clearer semantics with typealias",
        }),
      },
      {
        to: "/docs/kotlin/annotations-reflection",
        title: translate({
          id: "homepage.card.kotlin/annotations-reflection.title",
          message: "Annotations & Reflection",
        }),
        desc: translate({
          id: "homepage.card.kotlin/annotations-reflection.desc",
          message: "@Target / @Retention, KClass, the cost of kotlin-reflect",
        }),
      },
      {
        to: "/docs/kotlin/exceptions-assertions",
        title: translate({
          id: "homepage.card.kotlin/exceptions-assertions.title",
          message: "Exceptions & Assertions",
        }),
        desc: translate({
          id: "homepage.card.kotlin/exceptions-assertions.desc",
          message: "No checked exceptions, use for auto-close, require / check / error",
        }),
      },
      {
        to: "/docs/kotlin/java-interop",
        title: translate({
          id: "homepage.card.kotlin/java-interop.title",
          message: "Java Interoperability",
        }),
        desc: translate({
          id: "homepage.card.kotlin/java-interop.desc",
          message: "Platform types, @Nullable/@NonNull, SAM conversion, varargs",
        }),
      },
      {
        to: "/docs/kotlin/dsl-builders",
        title: translate({
          id: "homepage.card.kotlin/dsl-builders.title",
          message: "DSLs & Type-Safe Builders",
        }),
        desc: translate({
          id: "homepage.card.kotlin/dsl-builders.desc",
          message: "@DslMarker, lambdas with receiver, invoke convention",
        }),
      },
      {
        to: "/docs/kotlin/threads-concurrency",
        title: translate({
          id: "homepage.card.kotlin/threads-concurrency.title",
          message: "Threads & Concurrency Tools",
        }),
        desc: translate({
          id: "homepage.card.kotlin/threads-concurrency.desc",
          message: "@Volatile, synchronized, AtomicXxx, Mutex / Semaphore",
        }),
      },
      {
        to: "/docs/kotlin/testing",
        title: translate({
          id: "homepage.card.kotlin/testing.title",
          message: "Testing",
        }),
        desc: translate({
          id: "homepage.card.kotlin/testing.desc",
          message: "kotlin.test, JUnit5, MockK, runTest, Turbine for Flow",
        }),
      },
      {
        to: "/docs/kotlin/kotlin-2-k2",
        title: translate({
          id: "homepage.card.kotlin/kotlin-2-k2.title",
          message: "Kotlin 2.x & K2",
        }),
        desc: translate({
          id: "homepage.card.kotlin/kotlin-2-k2.desc",
          message: "K2 compiler, KMP shared logic, Gradle Kotlin DSL",
        }),
      },
    ],
  },
  {
    id: "compose",
    title: translate({
      id: "homepage.section.compose.title",
      message: "Jetpack Compose",
    }),
    subtitle: translate({
      id: "homepage.section.compose.subtitle",
      message: "Declarative UI, state, layout, animation, performance, and testing",
    }),
    items: [
      {
        to: "/docs/compose/composable-conventions",
        title: translate({
          id: "homepage.card.compose/composable-conventions.title",
          message: "@Composable Conventions",
        }),
        desc: translate({
          id: "homepage.card.compose/composable-conventions.desc",
          message: "Idempotent, side-effect free, nestable; cannot be called from regular functions",
        }),
      },
      {
        to: "/docs/compose/declarative-ui-recomposition",
        title: translate({
          id: "homepage.card.compose/declarative-ui-recomposition.title",
          message: "Declarative UI & Recomposition",
        }),
        desc: translate({
          id: "homepage.card.compose/declarative-ui-recomposition.desc",
          message: "State changes trigger recomposition; recomposition is local and skippable",
        }),
      },
      {
        to: "/docs/compose/composition-tree",
        title: translate({
          id: "homepage.card.compose/composition-tree.title",
          message: "Composition & Composition Tree",
        }),
        desc: translate({
          id: "homepage.card.compose/composition-tree.desc",
          message: "Composition lifecycle, implicit values via CompositionLocal",
        }),
      },
      {
        to: "/docs/compose/state-mutable-state-of",
        title: translate({
          id: "homepage.card.compose/state-mutable-state-of.title",
          message: "State & mutableStateOf",
        }),
        desc: translate({
          id: "homepage.card.compose/state-mutable-state-of.desc",
          message: "mutableStateOf + by delegate; reading subscribes",
        }),
      },
      {
        to: "/docs/compose/remember-saveable",
        title: translate({
          id: "homepage.card.compose/remember-saveable.title",
          message: "remember & rememberSaveable",
        }),
        desc: translate({
          id: "homepage.card.compose/remember-saveable.desc",
          message: "Remember across recompositions; Saveable also survives config changes and process death",
        }),
      },
      {
        to: "/docs/compose/state-hoisting",
        title: translate({
          id: "homepage.card.compose/state-hoisting.title",
          message: "State Hoisting",
        }),
        desc: translate({
          id: "homepage.card.compose/state-hoisting.desc",
          message: "Lift state up, pass events down; stateless, reusable, testable UI",
        }),
      },
      {
        to: "/docs/compose/udf",
        title: translate({
          id: "homepage.card.compose/udf.title",
          message: "Unidirectional Data Flow (UDF)",
        }),
        desc: translate({
          id: "homepage.card.compose/udf.desc",
          message: "ViewModel holds state, UI consumes it and sends events back",
        }),
      },
      {
        to: "/docs/compose/viewmodel-compose",
        title: translate({
          id: "homepage.card.compose/viewmodel-compose.title",
          message: "ViewModel + Compose",
        }),
        desc: translate({
          id: "homepage.card.compose/viewmodel-compose.desc",
          message: "viewModel(), hiltViewModel(), collectAsStateWithLifecycle",
        }),
      },
      {
        to: "/docs/compose/side-effects",
        title: translate({
          id: "homepage.card.compose/side-effects.title",
          message: "Side-Effect APIs",
        }),
        desc: translate({
          id: "homepage.card.compose/side-effects.desc",
          message: "When LaunchedEffect / SideEffect / DisposableEffect run",
        }),
      },
      {
        to: "/docs/compose/remember-coroutine-scope",
        title: translate({
          id: "homepage.card.compose/remember-coroutine-scope.title",
          message: "rememberCoroutineScope",
        }),
        desc: translate({
          id: "homepage.card.compose/remember-coroutine-scope.desc",
          message: "Launch coroutines from callbacks, cancelled when the composable leaves composition",
        }),
      },
      {
        to: "/docs/compose/remember-updated-state",
        title: translate({
          id: "homepage.card.compose/remember-updated-state.title",
          message: "rememberUpdatedState",
        }),
        desc: translate({
          id: "homepage.card.compose/remember-updated-state.desc",
          message: "Access the latest lambda inside long-lived effects without restarting",
        }),
      },
      {
        to: "/docs/compose/derived-state-of",
        title: translate({
          id: "homepage.card.compose/derived-state-of.title",
          message: "derivedStateOf",
        }),
        desc: translate({
          id: "homepage.card.compose/derived-state-of.desc",
          message: "Derive state from other state to reduce unnecessary recompositions",
        }),
      },
      {
        to: "/docs/compose/produce-state-snapshot-flow",
        title: translate({
          id: "homepage.card.compose/produce-state-snapshot-flow.title",
          message: "produceState / snapshotFlow",
        }),
        desc: translate({
          id: "homepage.card.compose/produce-state-snapshot-flow.desc",
          message: "Turn non-Compose data into State; turn State into Flow",
        }),
      },
      {
        to: "/docs/compose/layout-basics",
        title: translate({
          id: "homepage.card.compose/layout-basics.title",
          message: "Layout Basics",
        }),
        desc: translate({
          id: "homepage.card.compose/layout-basics.desc",
          message: "Row / Column / Box / Spacer, Arrangement, Alignment",
        }),
      },
      {
        to: "/docs/compose/modifier-mechanism",
        title: translate({
          id: "homepage.card.compose/modifier-mechanism.title",
          message: "Modifier Mechanism",
        }),
        desc: translate({
          id: "homepage.card.compose/modifier-mechanism.desc",
          message: "Chaining order is wrapping order; size before padding differs from the reverse",
        }),
      },
      {
        to: "/docs/compose/common-modifiers",
        title: translate({
          id: "homepage.card.compose/common-modifiers.title",
          message: "Common Modifiers",
        }),
        desc: translate({
          id: "homepage.card.compose/common-modifiers.desc",
          message: "padding, size, fillMaxWidth, weight, offset, clip, background, border",
        }),
      },
      {
        to: "/docs/compose/constraints-measurement",
        title: translate({
          id: "homepage.card.compose/constraints-measurement.title",
          message: "Constraints & Measurement",
        }),
        desc: translate({
          id: "homepage.card.compose/constraints-measurement.desc",
          message: "BoxWithConstraints, IntrinsicSize, reading state during measurement",
        }),
      },
      {
        to: "/docs/compose/lazy-list",
        title: translate({
          id: "homepage.card.compose/lazy-list.title",
          message: "LazyColumn / LazyRow",
        }),
        desc: translate({
          id: "homepage.card.compose/lazy-list.desc",
          message: "items, key, contentType, rememberLazyListState, restoring scroll position",
        }),
      },
      {
        to: "/docs/compose/lazy-grid",
        title: translate({
          id: "homepage.card.compose/lazy-grid.title",
          message: "LazyVerticalGrid / LazyRow",
        }),
        desc: translate({
          id: "homepage.card.compose/lazy-grid.desc",
          message: "GridCells, column spans, stickyHeader",
        }),
      },
      {
        to: "/docs/compose/lazy-performance",
        title: translate({
          id: "homepage.card.compose/lazy-performance.title",
          message: "Lazy List Performance",
        }),
        desc: translate({
          id: "homepage.card.compose/lazy-performance.desc",
          message: "Stable keys avoid rebuilds, no object creation in items, contentType reuse",
        }),
      },
      {
        to: "/docs/compose/paging3",
        title: translate({
          id: "homepage.card.compose/paging3.title",
          message: "Paging 3 Integration",
        }),
        desc: translate({
          id: "homepage.card.compose/paging3.desc",
          message: "collectAsLazyPagingItems, loading and error states",
        }),
      },
      {
        to: "/docs/compose/scaffold",
        title: translate({
          id: "homepage.card.compose/scaffold.title",
          message: "Scaffold",
        }),
        desc: translate({
          id: "homepage.card.compose/scaffold.desc",
          message: "topBar / bottomBar / floatingActionButton / snackbarHost",
        }),
      },
      {
        to: "/docs/compose/material3-components",
        title: translate({
          id: "homepage.card.compose/material3-components.title",
          message: "Material 3 Components",
        }),
        desc: translate({
          id: "homepage.card.compose/material3-components.desc",
          message: "Button, Card, Chip, TextField, Switch, Dialog, BottomSheet",
        }),
      },
      {
        to: "/docs/compose/top-app-bar",
        title: translate({
          id: "homepage.card.compose/top-app-bar.title",
          message: "TopAppBar & Navigation",
        }),
        desc: translate({
          id: "homepage.card.compose/top-app-bar.desc",
          message: "TopAppBarScrollBehavior, LargeTopAppBar collapse behavior",
        }),
      },
      {
        to: "/docs/compose/text-richtext",
        title: translate({
          id: "homepage.card.compose/text-richtext.title",
          message: "Text & Rich Text",
        }),
        desc: translate({
          id: "homepage.card.compose/text-richtext.desc",
          message: "AnnotatedString, SpanStyle, ClickableText / LinkAnnotation",
        }),
      },
      {
        to: "/docs/compose/theme-system",
        title: translate({
          id: "homepage.card.compose/theme-system.title",
          message: "Theme System",
        }),
        desc: translate({
          id: "homepage.card.compose/theme-system.desc",
          message: "MaterialTheme colorScheme / typography / shapes, dynamic color",
        }),
      },
      {
        to: "/docs/compose/dark-theme-design-system",
        title: translate({
          id: "homepage.card.compose/dark-theme-design-system.title",
          message: "Dark Mode & Custom Design Systems",
        }),
        desc: translate({
          id: "homepage.card.compose/dark-theme-design-system.desc",
          message: "Inject custom tokens with CompositionLocalProvider",
        }),
      },
      {
        to: "/docs/compose/image-loading",
        title: translate({
          id: "homepage.card.compose/image-loading.title",
          message: "Image Loading",
        }),
        desc: translate({
          id: "homepage.card.compose/image-loading.desc",
          message: "Image + painterResource, Coil AsyncImage, contentScale, crossfade",
        }),
      },
      {
        to: "/docs/compose/icons",
        title: translate({
          id: "homepage.card.compose/icons.title",
          message: "Icons",
        }),
        desc: translate({
          id: "homepage.card.compose/icons.desc",
          message: "Icons.Filled / Outlined / Rounded, custom ImageVector",
        }),
      },
      {
        to: "/docs/compose/property-animation",
        title: translate({
          id: "homepage.card.compose/property-animation.title",
          message: "Property Animation",
        }),
        desc: translate({
          id: "homepage.card.compose/property-animation.desc",
          message: "animate*AsState, animateContentSize, animateFloatAsState",
        }),
      },
      {
        to: "/docs/compose/visibility-animation",
        title: translate({
          id: "homepage.card.compose/visibility-animation.title",
          message: "Show/Hide Animations",
        }),
        desc: translate({
          id: "homepage.card.compose/visibility-animation.desc",
          message: "AnimatedVisibility, Crossfade, fadeIn / slideIn transitions",
        }),
      },
      {
        to: "/docs/compose/transition-api",
        title: translate({
          id: "homepage.card.compose/transition-api.title",
          message: "Transition API",
        }),
        desc: translate({
          id: "homepage.card.compose/transition-api.desc",
          message: "updateTransition, AnimatedContent, targetState-driven animation",
        }),
      },
      {
        to: "/docs/compose/gestures",
        title: translate({
          id: "homepage.card.compose/gestures.title",
          message: "Gesture Handling",
        }),
        desc: translate({
          id: "homepage.card.compose/gestures.desc",
          message: "clickable, combinedClickable, pointerInput, detectTapGestures",
        }),
      },
      {
        to: "/docs/compose/drag-swipe",
        title: translate({
          id: "homepage.card.compose/drag-swipe.title",
          message: "Drag & Swipe",
        }),
        desc: translate({
          id: "homepage.card.compose/drag-swipe.desc",
          message: "draggable, swipeable, anchoredDraggable, detectDragGestures",
        }),
      },
      {
        to: "/docs/compose/scroll-containers",
        title: translate({
          id: "homepage.card.compose/scroll-containers.title",
          message: "Scroll Containers",
        }),
        desc: translate({
          id: "homepage.card.compose/scroll-containers.desc",
          message: "verticalScroll, horizontalScroll, nestedScroll",
        }),
      },
      {
        to: "/docs/compose/input-focus",
        title: translate({
          id: "homepage.card.compose/input-focus.title",
          message: "Input & Focus",
        }),
        desc: translate({
          id: "homepage.card.compose/input-focus.desc",
          message: "FocusRequester, KeyboardOptions / Actions, ImeAction, BasicTextField",
        }),
      },
      {
        to: "/docs/compose/accessibility",
        title: translate({
          id: "homepage.card.compose/accessibility.title",
          message: "Accessibility",
        }),
        desc: translate({
          id: "homepage.card.compose/accessibility.desc",
          message: "contentDescription, semantics, mergeDescendants, heading()",
        }),
      },
      {
        to: "/docs/compose/test-tags",
        title: translate({
          id: "homepage.card.compose/test-tags.title",
          message: "Test Tags",
        }),
        desc: translate({
          id: "homepage.card.compose/test-tags.desc",
          message: "Modifier.testTag and locating nodes with onNodeWithTag",
        }),
      },
      {
        to: "/docs/compose/navigation-compose",
        title: translate({
          id: "homepage.card.compose/navigation-compose.title",
          message: "Navigation Compose",
        }),
        desc: translate({
          id: "homepage.card.compose/navigation-compose.desc",
          message: "NavHost, navController, arguments, deep links, type-safe routes",
        }),
      },
      {
        to: "/docs/compose/state-saving",
        title: translate({
          id: "homepage.card.compose/state-saving.title",
          message: "State Saving",
        }),
        desc: translate({
          id: "homepage.card.compose/state-saving.desc",
          message: "SavedStateHandle, custom Saver, restoring after process death",
        }),
      },
      {
        to: "/docs/compose/recomposition-stability",
        title: translate({
          id: "homepage.card.compose/recomposition-stability.title",
          message: "Recomposition Stability",
        }),
        desc: translate({
          id: "homepage.card.compose/recomposition-stability.desc",
          message: "stable / immutable, @Stable, avoid unstable parameters causing full recomposition",
        }),
      },
      {
        to: "/docs/compose/recomposition-scope",
        title: translate({
          id: "homepage.card.compose/recomposition-scope.title",
          message: "Recomposition Scope & Skipping",
        }),
        desc: translate({
          id: "homepage.card.compose/recomposition-scope.desc",
          message: "restartable / skippable, deferReads, deferred reads for lambda parameters",
        }),
      },
      {
        to: "/docs/compose/strong-skipping",
        title: translate({
          id: "homepage.card.compose/strong-skipping.title",
          message: "Strong Skipping",
        }),
        desc: translate({
          id: "homepage.card.compose/strong-skipping.desc",
          message: "Strong skipping is the default in Kotlin 2.0; stable keys still matter",
        }),
      },
      {
        to: "/docs/compose/custom-layout",
        title: translate({
          id: "homepage.card.compose/custom-layout.title",
          message: "Custom Layout",
        }),
        desc: translate({
          id: "homepage.card.compose/custom-layout.desc",
          message: "Layout + MeasurePolicy, SubcomposeLayout for on-demand composition",
        }),
      },
      {
        to: "/docs/compose/custom-drawing",
        title: translate({
          id: "homepage.card.compose/custom-drawing.title",
          message: "Custom Drawing",
        }),
        desc: translate({
          id: "homepage.card.compose/custom-drawing.desc",
          message: "Canvas, drawBehind, Path, Brush, DrawScope",
        }),
      },
      {
        to: "/docs/compose/window-insets",
        title: translate({
          id: "homepage.card.compose/window-insets.title",
          message: "Window Insets",
        }),
        desc: translate({
          id: "homepage.card.compose/window-insets.desc",
          message: "WindowInsets, safeDrawingPadding, edge-to-edge, foldable support",
        }),
      },
      {
        to: "/docs/compose/pull-to-refresh",
        title: translate({
          id: "homepage.card.compose/pull-to-refresh.title",
          message: "Pull to Refresh",
        }),
        desc: translate({
          id: "homepage.card.compose/pull-to-refresh.desc",
          message: "PullToRefreshBox / M3 pull-to-refresh components and state",
        }),
      },
      {
        to: "/docs/compose/dialogs-popups",
        title: translate({
          id: "homepage.card.compose/dialogs-popups.title",
          message: "Dialogs & Popups",
        }),
        desc: translate({
          id: "homepage.card.compose/dialogs-popups.desc",
          message: "Dialog, AlertDialog, Popup, DropdownMenu, ModalBottomSheet",
        }),
      },
      {
        to: "/docs/compose/view-interop",
        title: translate({
          id: "homepage.card.compose/view-interop.title",
          message: "View Interoperability",
        }),
        desc: translate({
          id: "homepage.card.compose/view-interop.desc",
          message: "AndroidView, ComposeView; watch lifecycles and memory leaks",
        }),
      },
      {
        to: "/docs/compose/lifecycle-aware",
        title: translate({
          id: "homepage.card.compose/lifecycle-aware.title",
          message: "Lifecycle Awareness",
        }),
        desc: translate({
          id: "homepage.card.compose/lifecycle-aware.desc",
          message: "Bind events with LifecycleEventEffect / LifecycleResumeEffect",
        }),
      },
      {
        to: "/docs/compose/performance-profiling",
        title: translate({
          id: "homepage.card.compose/performance-profiling.title",
          message: "Performance Profiling",
        }),
        desc: translate({
          id: "homepage.card.compose/performance-profiling.desc",
          message: "Layout Inspector recomposition counts, compiler reports, Composition tracing",
        }),
      },
      {
        to: "/docs/compose/preview",
        title: translate({
          id: "homepage.card.compose/preview.title",
          message: "@Preview",
        }),
        desc: translate({
          id: "homepage.card.compose/preview.desc",
          message: "Multi-device previews, PreviewParameter, Live Edit",
        }),
      },
      {
        to: "/docs/compose/ui-testing",
        title: translate({
          id: "homepage.card.compose/ui-testing.title",
          message: "UI Testing",
        }),
        desc: translate({
          id: "homepage.card.compose/ui-testing.desc",
          message: "createComposeRule, onNodeWithText, assertIsDisplayed, actions",
        }),
      },
      {
        to: "/docs/compose/bom-versions",
        title: translate({
          id: "homepage.card.compose/bom-versions.title",
          message: "Dependencies & Versions",
        }),
        desc: translate({
          id: "homepage.card.compose/bom-versions.desc",
          message: "compose-bom aligns Compose versions; the Compose compiler ships with Kotlin 2.0+",
        }),
      },
    ],
  },
  {
    id: "okhttp",
    title: translate({
      id: "homepage.section.okhttp.title",
      message: "OkHttp Networking",
    }),
    subtitle: translate({
      id: "homepage.section.okhttp.subtitle",
      message: "Request model, interceptors, caching, security, debugging, and integration",
    }),
    items: [
      {
        to: "/docs/okhttp/client-singleton",
        title: translate({
          id: "homepage.card.okhttp/client-singleton.title",
          message: "OkHttpClient Singleton",
        }),
        desc: translate({
          id: "homepage.card.okhttp/client-singleton.desc",
          message: "Reuse the connection pool and thread pool; avoid creating a client per request",
        }),
      },
      {
        to: "/docs/okhttp/client-timeouts",
        title: translate({
          id: "homepage.card.okhttp/client-timeouts.title",
          message: "Client Configuration",
        }),
        desc: translate({
          id: "homepage.card.okhttp/client-timeouts.desc",
          message: "connectTimeout / readTimeout / writeTimeout / callTimeout",
        }),
      },
      {
        to: "/docs/okhttp/retry-connection",
        title: translate({
          id: "homepage.card.okhttp/retry-connection.title",
          message: "Retries & Connections",
        }),
        desc: translate({
          id: "homepage.card.okhttp/retry-connection.desc",
          message: "retryOnConnectionFailure, route selection and trying multiple IPs",
        }),
      },
      {
        to: "/docs/okhttp/request-response-model",
        title: translate({
          id: "homepage.card.okhttp/request-response-model.title",
          message: "Request / Response Model",
        }),
        desc: translate({
          id: "homepage.card.okhttp/request-response-model.desc",
          message: "Request.Builder, Headers, RequestBody, ResponseBody",
        }),
      },
      {
        to: "/docs/okhttp/sync-async",
        title: translate({
          id: "homepage.card.okhttp/sync-async.title",
          message: "Sync & Async Requests",
        }),
        desc: translate({
          id: "homepage.card.okhttp/sync-async.desc",
          message: "execute() blocks the thread; enqueue() + Callback switches threads",
        }),
      },
      {
        to: "/docs/okhttp/cancel-call",
        title: translate({
          id: "homepage.card.okhttp/cancel-call.title",
          message: "Cancelling Requests",
        }),
        desc: translate({
          id: "homepage.card.okhttp/cancel-call.desc",
          message: "Call.cancel(); cancel on screen destroy to avoid callbacks to a dead screen",
        }),
      },
      {
        to: "/docs/okhttp/coroutine-integration",
        title: translate({
          id: "homepage.card.okhttp/coroutine-integration.title",
          message: "Coroutine Integration",
        }),
        desc: translate({
          id: "homepage.card.okhttp/coroutine-integration.desc",
          message: "Wrap enqueue with suspendCancellableCoroutine; withContext(IO)",
        }),
      },
      {
        to: "/docs/okhttp/connection-pool",
        title: translate({
          id: "homepage.card.okhttp/connection-pool.title",
          message: "ConnectionPool",
        }),
        desc: translate({
          id: "homepage.card.okhttp/connection-pool.desc",
          message: "Keep-alive reuse, max idle connections, keep-alive duration",
        }),
      },
      {
        to: "/docs/okhttp/http2-multiplexing",
        title: translate({
          id: "homepage.card.okhttp/http2-multiplexing.title",
          message: "HTTP/2 & Multiplexing",
        }),
        desc: translate({
          id: "homepage.card.okhttp/http2-multiplexing.desc",
          message: "Protocol negotiation, multiplexed streams per host, HTTP/3 (QUIC) support",
        }),
      },
      {
        to: "/docs/okhttp/interceptor-types",
        title: translate({
          id: "homepage.card.okhttp/interceptor-types.title",
          message: "Interceptor Types",
        }),
        desc: translate({
          id: "homepage.card.okhttp/interceptor-types.desc",
          message: "Application vs network interceptors: position and invocation count",
        }),
      },
      {
        to: "/docs/okhttp/interceptor-chain",
        title: translate({
          id: "homepage.card.okhttp/interceptor-chain.title",
          message: "Interceptor Chain",
        }),
        desc: translate({
          id: "homepage.card.okhttp/interceptor-chain.desc",
          message: "RealInterceptorChain and the proceed(request) chain-of-responsibility model",
        }),
      },
      {
        to: "/docs/okhttp/custom-interceptors",
        title: translate({
          id: "homepage.card.okhttp/custom-interceptors.title",
          message: "Custom Interceptors",
        }),
        desc: translate({
          id: "homepage.card.okhttp/custom-interceptors.desc",
          message: "Shared headers, auth, logging, retries, and mocking",
        }),
      },
      {
        to: "/docs/okhttp/logging-interceptor",
        title: translate({
          id: "homepage.card.okhttp/logging-interceptor.title",
          message: "HttpLoggingInterceptor",
        }),
        desc: translate({
          id: "homepage.card.okhttp/logging-interceptor.desc",
          message: "BASIC / HEADERS / BODY levels and disabling it in release builds",
        }),
      },
      {
        to: "/docs/okhttp/authenticator",
        title: translate({
          id: "homepage.card.okhttp/authenticator.title",
          message: "Authenticator",
        }),
        desc: translate({
          id: "homepage.card.okhttp/authenticator.desc",
          message: "Refresh the token on 401 and replay the request, with a retry limit",
        }),
      },
      {
        to: "/docs/okhttp/cookiejar",
        title: translate({
          id: "homepage.card.okhttp/cookiejar.title",
          message: "CookieJar",
        }),
        desc: translate({
          id: "homepage.card.okhttp/cookiejar.desc",
          message: "In-memory and persistent cookies, PersistentCookieJar options",
        }),
      },
      {
        to: "/docs/okhttp/dns",
        title: translate({
          id: "homepage.card.okhttp/dns.title",
          message: "DNS & Custom Dns",
        }),
        desc: translate({
          id: "homepage.card.okhttp/dns.desc",
          message: "Dns interface, HTTPDNS, DNS over HTTPS resolution",
        }),
      },
      {
        to: "/docs/okhttp/tls-certificates",
        title: translate({
          id: "homepage.card.okhttp/tls-certificates.title",
          message: "TLS & Certificates",
        }),
        desc: translate({
          id: "homepage.card.okhttp/tls-certificates.desc",
          message: "SSLSocketFactory, X509TrustManager, handling self-signed certificates",
        }),
      },
      {
        to: "/docs/okhttp/certificate-pinning",
        title: translate({
          id: "homepage.card.okhttp/certificate-pinning.title",
          message: "Certificate Pinning",
        }),
        desc: translate({
          id: "homepage.card.okhttp/certificate-pinning.desc",
          message: "CertificatePinner against MITM attacks and certificate rotation risk",
        }),
      },
      {
        to: "/docs/okhttp/proxy-debugging",
        title: translate({
          id: "homepage.card.okhttp/proxy-debugging.title",
          message: "Proxies & Packet Capture",
        }),
        desc: translate({
          id: "homepage.card.okhttp/proxy-debugging.desc",
          message: "proxy(), Charles / mitmproxy debugging setup",
        }),
      },
      {
        to: "/docs/okhttp/cache",
        title: translate({
          id: "homepage.card.okhttp/cache.title",
          message: "HTTP Cache",
        }),
        desc: translate({
          id: "homepage.card.okhttp/cache.desc",
          message: "DiskLruCache, Cache-Control, fresh vs. revalidated cache",
        }),
      },
      {
        to: "/docs/okhttp/conditional-requests",
        title: translate({
          id: "homepage.card.okhttp/conditional-requests.title",
          message: "Conditional Requests",
        }),
        desc: translate({
          id: "homepage.card.okhttp/conditional-requests.desc",
          message: "ETag / If-None-Match, Last-Modified / If-Modified-Since, 304",
        }),
      },
      {
        to: "/docs/okhttp/compression",
        title: translate({
          id: "homepage.card.okhttp/compression.title",
          message: "Compression",
        }),
        desc: translate({
          id: "homepage.card.okhttp/compression.desc",
          message: "Automatic gzip decompression, transparent request compression, Content-Encoding",
        }),
      },
      {
        to: "/docs/okhttp/form-multipart-upload",
        title: translate({
          id: "homepage.card.okhttp/form-multipart-upload.title",
          message: "Forms & File Uploads",
        }),
        desc: translate({
          id: "homepage.card.okhttp/form-multipart-upload.desc",
          message: "FormBody, MultipartBody, upload progress callbacks",
        }),
      },
      {
        to: "/docs/okhttp/file-download",
        title: translate({
          id: "homepage.card.okhttp/file-download.title",
          message: "File Downloads",
        }),
        desc: translate({
          id: "homepage.card.okhttp/file-download.desc",
          message: "ResponseBody.byteStream, Range resume, writing to disk",
        }),
      },
      {
        to: "/docs/okhttp/redirects",
        title: translate({
          id: "homepage.card.okhttp/redirects.title",
          message: "Redirects",
        }),
        desc: translate({
          id: "homepage.card.okhttp/redirects.desc",
          message: "followRedirects / followSslRedirects, custom redirect policies",
        }),
      },
      {
        to: "/docs/okhttp/websocket",
        title: translate({
          id: "homepage.card.okhttp/websocket.title",
          message: "WebSocket",
        }),
        desc: translate({
          id: "homepage.card.okhttp/websocket.desc",
          message: "newWebSocket, WebSocketListener, ping/pong heartbeats and reconnection",
        }),
      },
      {
        to: "/docs/okhttp/sse",
        title: translate({
          id: "homepage.card.okhttp/sse.title",
          message: "SSE Streaming",
        }),
        desc: translate({
          id: "homepage.card.okhttp/sse.desc",
          message: "okhttp-sse EventSource, server push, reconnecting after disconnects",
        }),
      },
      {
        to: "/docs/okhttp/response-body-close",
        title: translate({
          id: "homepage.card.okhttp/response-body-close.title",
          message: "Always Close Response Bodies",
        }),
        desc: translate({
          id: "homepage.card.okhttp/response-body-close.desc",
          message: "use / close to release connections, or the connection pool is exhausted",
        }),
      },
      {
        to: "/docs/okhttp/exception-types",
        title: translate({
          id: "homepage.card.okhttp/exception-types.title",
          message: "Exception Types",
        }),
        desc: translate({
          id: "homepage.card.okhttp/exception-types.desc",
          message: "UnknownHostException, ConnectException, SocketTimeoutException",
        }),
      },
      {
        to: "/docs/okhttp/event-listener",
        title: translate({
          id: "homepage.card.okhttp/event-listener.title",
          message: "EventListener Monitoring",
        }),
        desc: translate({
          id: "homepage.card.okhttp/event-listener.desc",
          message: "Collect DNS / TCP / TLS / first-byte timings for network quality analysis",
        }),
      },
      {
        to: "/docs/okhttp/dispatcher",
        title: translate({
          id: "homepage.card.okhttp/dispatcher.title",
          message: "Dispatcher Concurrency",
        }),
        desc: translate({
          id: "homepage.card.okhttp/dispatcher.desc",
          message: "maxRequests, maxRequestsPerHost, and request queuing",
        }),
      },
      {
        to: "/docs/okhttp/mockwebserver",
        title: translate({
          id: "homepage.card.okhttp/mockwebserver.title",
          message: "MockWebServer Testing",
        }),
        desc: translate({
          id: "homepage.card.okhttp/mockwebserver.desc",
          message: "Simulate responses, timeouts, and error codes locally to cover network branches",
        }),
      },
      {
        to: "/docs/okhttp/retrofit",
        title: translate({
          id: "homepage.card.okhttp/retrofit.title",
          message: "Retrofit Integration",
        }),
        desc: translate({
          id: "homepage.card.okhttp/retrofit.desc",
          message: "Converter / CallAdapter, suspend APIs, dynamic proxy internals",
        }),
      },
      {
        to: "/docs/okhttp/serialization",
        title: translate({
          id: "homepage.card.okhttp/serialization.title",
          message: "Serialization Options",
        }),
        desc: translate({
          id: "homepage.card.okhttp/serialization.desc",
          message: "Moshi, Gson, and kotlinx.serialization Converter integration",
        }),
      },
      {
        to: "/docs/okhttp/cleartext-security",
        title: translate({
          id: "homepage.card.okhttp/cleartext-security.title",
          message: "Cleartext Traffic & Security Config",
        }),
        desc: translate({
          id: "homepage.card.okhttp/cleartext-security.desc",
          message: "networkSecurityConfig, cleartextTrafficPermitted",
        }),
      },
      {
        to: "/docs/okhttp/image-pipeline",
        title: translate({
          id: "homepage.card.okhttp/image-pipeline.title",
          message: "Image Loading Pipeline",
        }),
        desc: translate({
          id: "homepage.card.okhttp/image-pipeline.desc",
          message: "Coil / Glide reuse the OkHttp client and cache underneath",
        }),
      },
      {
        to: "/docs/okhttp/weak-network-retry",
        title: translate({
          id: "homepage.card.okhttp/weak-network-retry.title",
          message: "Weak Networks & Retry Strategy",
        }),
        desc: translate({
          id: "homepage.card.okhttp/weak-network-retry.desc",
          message: "Layered timeouts, exponential backoff, idempotency guarantees",
        }),
      },
      {
        to: "/docs/okhttp/okhttp5-migration",
        title: translate({
          id: "homepage.card.okhttp/okhttp5-migration.title",
          message: "OkHttp 4 → 5 Migration",
        }),
        desc: translate({
          id: "homepage.card.okhttp/okhttp5-migration.desc",
          message: "Kotlin-first APIs, package changes, and compatibility notes",
        }),
      },
    ],
  },
];

function KnowledgeSection({section}) {
  return (
    <section id={section.id} className={styles.section}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            {section.title}
          </Heading>
          <p className={styles.sectionSubtitle}>{section.subtitle}</p>
          <span className={styles.count}>
            {translate(
              {id: 'homepage.section.count', message: '{count} topics'},
              {count: section.items.length},
            )}
          </span>
        </div>
        <ol className={styles.grid}>
          {section.items.map((item, idx) => (
            <li key={item.to} className={styles.card}>
              <Link to={item.to} className={styles.cardLink}>
                <span className={styles.index}>{idx + 1}</span>
                <div>
                  <p className={styles.cardTitle}>{item.title}</p>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function HomepageFeatures() {
  return (
    <div className={styles.features}>
      {knowledge.map((section) => (
        <KnowledgeSection key={section.id} section={section} />
      ))}
    </div>
  );
}
