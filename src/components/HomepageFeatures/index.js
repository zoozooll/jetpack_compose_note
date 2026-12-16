import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// 每项格式：[知识点, 一句话说明]
// 详情页路径按知识点名称在 detailPaths 中查找，键名必须与上面的名称完全一致
const knowledge = [
  {
    id: 'kotlin',
    title: 'Kotlin 语言基础',
    subtitle: '语法、类型系统、集合、协程与工程实践',
    items: [
      ['val / var 与不可变性', '优先 val；var 仅在确需变更时使用，便于推理状态'],
      ['类型推断与显式类型', '局部变量可推断，公开 API 建议显式声明返回类型'],
      ['字符串模板与原始字符串', '$name / ${expr}；""" 多行文本配合 trimIndent()'],
      ['空安全体系', '可空类型 T?、安全调用 ?.、Elvis ?:、let 兜底，少用 !!'],
      ['智能转换（smart cast）', 'is 判断后自动转型；val 属性与局部变量可智能转换'],
      ['类型检查与转换', 'is / !is、as / as? 强制与安全转换、Unchecked cast 风险'],
      ['if / when 表达式', '有返回值；when 支持无参形式当作多分支条件'],
      ['循环与区间', 'for-in、.. / until / downTo / step、repeat(n)、带索引 withIndex()'],
      ['函数进阶', '默认参数、命名参数、单表达式函数、局部函数'],
      ['扩展函数与扩展属性', '静态解析、不可覆写；谨慎使用以免污染调用点'],
      ['高阶函数与函数类型', '(Int) -> String、(A, B) -> C、it 单参数约定'],
      ['inline / noinline / crossinline', '消除 lambda 开销、非局部返回控制、reified 泛型实化'],
      ['JVM 互操作注解', '@JvmStatic、@JvmField、@JvmOverloads、@JvmName'],
      ['数据类 data class', 'copy、componentN、equals/hashCode/toString 自动生成规则'],
      ['密封类 sealed class/interface', '受限继承层级，配合 when 实现穷尽分支'],
      ['枚举类 enum class', '带属性与方法的枚举、values()、when 穷尽性'],
      ['object 与伴生对象', '单例对象、companion object、对象表达式（匿名对象）'],
      ['类与构造细节', '主/次构造函数、init 块执行顺序、属性初始化顺序'],
      ['继承与接口', 'open / final / abstract / override、接口默认实现、多实现冲突'],
      ['可见性修饰符', 'private、protected、internal（模块内）、public 的适用范围'],
      ['属性委托', 'by lazy、Delegates.observable / vetoable、ReadWriteProperty'],
      ['类委托 by', '用委托替代继承实现装饰者模式，减少模板代码'],
      ['作用域函数', 'let / run / with / apply / also 的接收者、返回值与典型场景'],
      ['集合操作符', 'map / filter / flatMap / groupBy / associate / partition / zip / windowed'],
      ['聚合与折叠', 'fold / reduce / sumOf / maxByOrNull / sortedBy / distinctBy'],
      ['Sequence 惰性序列', 'generateSequence、asSequence、大数据量避免中间集合'],
      ['泛型与型变', 'out / in、星投影 *、where 多约束、泛型实化 reified'],
      ['协程基础', 'suspend、CoroutineScope、launch / async、Job / Deferred'],
      ['调度器 Dispatchers', 'Main / IO / Default、withContext 切换线程'],
      ['结构化并发', 'coroutineScope / supervisorScope、父子关系、取消传播'],
      ['协程异常处理', 'CoroutineExceptionHandler、SupervisorJob、try/catch 边界'],
      ['Flow 冷流', 'flow {}、map / filter / debounce、collect / collectLatest'],
      ['StateFlow / SharedFlow', '热流、stateIn / shareIn、初始值与重放策略'],
      ['Flow 背压与缓冲', 'buffer / conflate / collectLatest 的语义差异'],
      ['Channel 与 produce', '生产者-消费者、容量策略、与 Flow 的取舍'],
      ['运算符重载', 'plus、get、invoke、contains、compareTo、componentN'],
      ['解构声明', 'componentN、Pair / Triple、lambda 参数解构'],
      ['infix 与 tailrec', '中缀调用提升可读性；尾递归优化避免栈溢出'],
      ['内联类与类型别名', 'value class 零开销包装、typealias 提升语义清晰度'],
      ['注解与反射', '@Target / @Retention、KClass、kotlin-reflect 成本'],
      ['异常与断言', '无受检异常、use 自动关闭、require / check / error'],
      ['Java 互操作', '平台类型、@Nullable/@NonNull、SAM 转换、可变参数'],
      ['DSL 与类型安全构建器', '@DslMarker、带接收者 lambda、invoke 约定'],
      ['线程与并发工具', '@Volatile、synchronized、AtomicXxx、Mutex / Semaphore'],
      ['测试相关', 'kotlin.test、JUnit5、MockK、runTest、Turbine 测 Flow'],
      ['Kotlin 2.x 与 K2', 'K2 编译器、KMP 多平台共享逻辑、Gradle Kotlin DSL'],
    ],
  },
  {
    id: 'compose',
    title: 'Jetpack Compose',
    subtitle: '声明式 UI、状态、布局、动画、性能与测试',
    items: [
      ['@Composable 函数约定', '幂等、无副作用、可嵌套调用；不可在普通函数中调用'],
      ['声明式 UI 与重组', '状态变化触发重组；重组是局部、可跳过的'],
      ['组合与组合树', 'Composition 生命周期、CompositionLocal 隐式传值'],
      ['State 与 mutableStateOf', 'mutableStateOf + by 委托，读取即订阅'],
      ['remember 与 rememberSaveable', '跨重组记忆状态；Saveable 支持配置变更与进程恢复'],
      ['状态提升（state hoisting）', '状态上提、事件下传，UI 无状态、可复用可测试'],
      ['单向数据流 UDF', 'ViewModel 持有状态，UI 消费状态并回调事件'],
      ['ViewModel + Compose', 'viewModel()、hiltViewModel()、collectAsStateWithLifecycle'],
      ['副作用 API', 'LaunchedEffect / SideEffect / DisposableEffect 的触发时机'],
      ['rememberCoroutineScope', '在回调中启动协程，随组件离开组合自动取消'],
      ['rememberUpdatedState', '在长生命周期 effect 中访问最新 lambda 而不重启'],
      ['derivedStateOf', '由其他状态派生的状态，减少不必要的重组'],
      ['produceState / snapshotFlow', '把非 Compose 数据转为 State；把 State 转为 Flow'],
      ['布局基础', 'Row / Column / Box / Spacer、Arrangement、Alignment'],
      ['Modifier 机制', '链式顺序即包装顺序，先 size 后 padding 与反之结果不同'],
      ['常用 Modifier', 'padding、size、fillMaxWidth、weight、offset、clip、background、border'],
      ['约束与测量', 'BoxWithConstraints、IntrinsicSize、测量阶段只读状态'],
      ['LazyColumn / LazyRow', 'items、key、contentType、rememberLazyListState、滚动位置恢复'],
      ['LazyVerticalGrid / LazyRow', 'GridCells、跨列 span、stickyHeader'],
      ['Lazy 性能要点', '稳定 key 避免重建、避免在 item 内创建对象、contentType 复用'],
      ['Paging 3 集成', 'collectAsLazyPagingItems、加载态与错误态处理'],
      ['Scaffold 骨架', 'topBar / bottomBar / floatingActionButton / snackbarHost'],
      ['Material 3 组件', 'Button、Card、Chip、TextField、Switch、Dialog、BottomSheet'],
      ['TopAppBar 与导航', 'TopAppBarScrollBehavior、LargeTopAppBar 折叠效果'],
      ['Text 与富文本', 'AnnotatedString、SpanStyle、ClickableText / LinkAnnotation'],
      ['主题系统', 'MaterialTheme 的 colorScheme / typography / shapes、动态取色'],
      ['暗色模式与自定义设计系统', 'CompositionLocalProvider 注入自定义 token'],
      ['图片加载', 'Image + painterResource、Coil AsyncImage、contentScale、crossfade'],
      ['图标', 'Icons.Filled / Outlined / Rounded、自定义 ImageVector'],
      ['属性动画', 'animate*AsState、animateContentSize、animateFloatAsState'],
      ['显示/隐藏动画', 'AnimatedVisibility、Crossfade、fadeIn / slideIn 过渡'],
      ['Transition API', 'updateTransition、AnimatedContent、targetState 驱动动画'],
      ['手势处理', 'clickable、combinedClickable、pointerInput、detectTapGestures'],
      ['拖拽与滑动', 'draggable、swipeable、anchoredDraggable、detectDragGestures'],
      ['滚动容器', 'verticalScroll、horizontalScroll、nestedScroll 嵌套滚动'],
      ['输入与焦点', 'FocusRequester、KeyboardOptions / Actions、ImeAction、BasicTextField'],
      ['无障碍支持', 'contentDescription、semantics、mergeDescendants、heading()'],
      ['测试标记', 'Modifier.testTag 与 onNodeWithTag 定位'],
      ['Navigation Compose', 'NavHost、navController、参数传递、深层链接、类型安全路由'],
      ['状态保存', 'SavedStateHandle、自定义 Saver、进程死亡恢复'],
      ['重组稳定性', 'stable / immutable、@Stable、避免不稳定参数导致全量重组'],
      ['重组范围与跳过', 'restartable / skippable、deferReads、lambda 参数延迟读取'],
      ['强跳过模式', 'Kotlin 2.0 默认 strong skipping，稳定 key 依旧重要'],
      ['自定义 Layout', 'Layout + MeasurePolicy、SubcomposeLayout 按需组合'],
      ['自定义绘制', 'Canvas、drawBehind、Path、Brush、DrawScope'],
      ['窗口适配', 'WindowInsets、safeDrawingPadding、edge-to-edge、折叠屏适配'],
      ['下拉刷新', 'PullToRefreshBox / M3 下拉刷新组件与状态'],
      ['弹层组件', 'Dialog、AlertDialog、Popup、DropdownMenu、ModalBottomSheet'],
      ['与 View 互操作', 'AndroidView、ComposeView，注意生命周期与内存泄漏'],
      ['生命周期感知', 'LifecycleEventEffect / LifecycleResumeEffect 绑定事件'],
      ['性能调试', 'Layout Inspector 重组计数、编译器报告、Composition tracing'],
      ['@Preview', '多设备预览、PreviewParameter、Live Edit 实时预览'],
      ['UI 测试', 'createComposeRule、onNodeWithText、assertIsDisplayed、执行动作'],
      ['依赖与版本', 'compose-bom 统一版本、Compose Compiler 与 Kotlin 版本对齐'],
    ],
  },
  {
    id: 'okhttp',
    title: 'OkHttp 网络层',
    subtitle: '请求模型、拦截器、缓存、安全、调试与集成',
    items: [
      ['OkHttpClient 单例', '复用连接池与线程池，避免每次请求新建客户端'],
      ['Client 配置项', 'connectTimeout / readTimeout / writeTimeout / callTimeout'],
      ['重试与连接', 'retryOnConnectionFailure、连接失败路由与多 IP 尝试'],
      ['Request / Response 模型', 'Request.Builder、Headers、RequestBody、ResponseBody'],
      ['同步与异步请求', 'execute() 阻塞线程、enqueue() + Callback 回调切线程'],
      ['请求取消', 'Call.cancel()、页面销毁时取消，避免回调到已销毁页面'],
      ['与协程集成', 'suspendCancellableCoroutine 包装 enqueue、withContext(IO)'],
      ['连接池 ConnectionPool', 'keep-alive 复用、最大空闲连接数与存活时间'],
      ['HTTP/2 与多路复用', '协议协商、同域并发流复用、HTTP/3 (QUIC) 支持'],
      ['拦截器分类', '应用拦截器 vs 网络拦截器：执行位置与调用次数差异'],
      ['拦截器链', 'RealInterceptorChain、proceed(request) 的责任链模型'],
      ['自定义拦截器', '统一 header、鉴权、日志、重试、Mock 场景'],
      ['HttpLoggingInterceptor', 'BASIC / HEADERS / BODY 级别与上线关闭策略'],
      ['认证 Authenticator', '401 时刷新 Token 并重放请求、重试次数上限'],
      ['CookieJar', '内存与持久化 Cookie、PersistentCookieJar 方案'],
      ['DNS 与自定义 Dns', 'Dns 接口、HTTPDNS、DNS over HTTPS 解析'],
      ['TLS 与证书', 'SSLSocketFactory、X509TrustManager、自签名证书处理'],
      ['证书固定', 'CertificatePinner 防中间人攻击与证书轮换风险'],
      ['代理与抓包', 'proxy()、Charles / mitmproxy 调试配置'],
      ['缓存 Cache', 'DiskLruCache、Cache-Control、强缓存与协商缓存'],
      ['条件请求', 'ETag / If-None-Match、Last-Modified / If-Modified-Since、304'],
      ['压缩', 'gzip 自动解压、请求体透明压缩与 Content-Encoding'],
      ['表单与文件上传', 'FormBody、MultipartBody、上传进度回调'],
      ['文件下载', 'ResponseBody.byteStream、Range 断点续传、写入磁盘'],
      ['重定向', 'followRedirects / followSslRedirects、自定义重定向策略'],
      ['WebSocket', 'newWebSocket、WebSocketListener、ping/pong 心跳与重连'],
      ['SSE 流式响应', 'okhttp-sse EventSource、服务端推送与断线恢复'],
      ['响应体必须关闭', 'use / close 释放连接，否则连接池耗尽'],
      ['异常体系', 'UnknownHostException、ConnectException、SocketTimeoutException'],
      ['EventListener 监控', '采集 DNS / TCP / TLS / 首包耗时，用于网络质量分析'],
      ['Dispatcher 并发控制', 'maxRequests、maxRequestsPerHost 与请求排队'],
      ['MockWebServer 测试', '本地模拟响应、超时、错误码，覆盖网络分支'],
      ['Retrofit 集成', 'Converter / CallAdapter、suspend 接口、动态代理原理'],
      ['序列化方案', 'Moshi、Gson、kotlinx.serialization 的 Converter 对接'],
      ['明文流量与安全配置', 'networkSecurityConfig、cleartextTrafficPermitted'],
      ['图片加载链路', 'Coil / Glide 底层复用 OkHttp 客户端与缓存'],
      ['弱网与重试策略', '超时分层、指数退避、幂等性保证'],
      ['OkHttp 4 → 5 迁移', 'Kotlin 化 API、包结构变化与兼容性注意点'],
    ],
  },
];

// 知识点名称 -> 详情页路径。每个条目都对应 docs/ 下的一篇文档。
const detailPaths = {
  // Kotlin
  'val / var 与不可变性': '/docs/kotlin/val-var-immutability',
  '类型推断与显式类型': '/docs/kotlin/type-inference',
  '字符串模板与原始字符串': '/docs/kotlin/string-templates',
  '空安全体系': '/docs/kotlin/null-safety',
  '智能转换（smart cast）': '/docs/kotlin/smart-cast',
  '类型检查与转换': '/docs/kotlin/type-check-and-cast',
  'if / when 表达式': '/docs/kotlin/if-when-expressions',
  '循环与区间': '/docs/kotlin/loops-and-ranges',
  '函数进阶': '/docs/kotlin/function-advanced',
  '扩展函数与扩展属性': '/docs/kotlin/extension-functions',
  '高阶函数与函数类型': '/docs/kotlin/higher-order-functions',
  'inline / noinline / crossinline': '/docs/kotlin/inline-modifiers',
  'JVM 互操作注解': '/docs/kotlin/jvm-interop-annotations',
  '数据类 data class': '/docs/kotlin/data-class',
  '密封类 sealed class/interface': '/docs/kotlin/sealed-class',
  '枚举类 enum class': '/docs/kotlin/enum-class',
  'object 与伴生对象': '/docs/kotlin/object-companion',
  '类与构造细节': '/docs/kotlin/class-constructors',
  '继承与接口': '/docs/kotlin/inheritance-interface',
  '可见性修饰符': '/docs/kotlin/visibility-modifiers',
  '属性委托': '/docs/kotlin/property-delegation',
  '类委托 by': '/docs/kotlin/class-delegation',
  '作用域函数': '/docs/kotlin/scope-functions',
  '集合操作符': '/docs/kotlin/collection-operators',
  '聚合与折叠': '/docs/kotlin/aggregate-fold',
  'Sequence 惰性序列': '/docs/kotlin/sequences',
  '泛型与型变': '/docs/kotlin/generics-variance',
  '协程基础': '/docs/kotlin/coroutine-basics',
  '调度器 Dispatchers': '/docs/kotlin/dispatchers',
  '结构化并发': '/docs/kotlin/structured-concurrency',
  '协程异常处理': '/docs/kotlin/coroutine-exception-handling',
  'Flow 冷流': '/docs/kotlin/flow-cold-stream',
  'StateFlow / SharedFlow': '/docs/kotlin/stateflow-sharedflow',
  'Flow 背压与缓冲': '/docs/kotlin/flow-backpressure',
  'Channel 与 produce': '/docs/kotlin/channel-produce',
  '运算符重载': '/docs/kotlin/operator-overloading',
  '解构声明': '/docs/kotlin/destructuring',
  'infix 与 tailrec': '/docs/kotlin/infix-tailrec',
  '内联类与类型别名': '/docs/kotlin/value-class-typealias',
  '注解与反射': '/docs/kotlin/annotations-reflection',
  '异常与断言': '/docs/kotlin/exceptions-assertions',
  'Java 互操作': '/docs/kotlin/java-interop',
  'DSL 与类型安全构建器': '/docs/kotlin/dsl-builders',
  '线程与并发工具': '/docs/kotlin/threads-concurrency',
  '测试相关': '/docs/kotlin/testing',
  'Kotlin 2.x 与 K2': '/docs/kotlin/kotlin-2-k2',
  // Compose
  '@Composable 函数约定': '/docs/compose/composable-conventions',
  '声明式 UI 与重组': '/docs/compose/declarative-ui-recomposition',
  '组合与组合树': '/docs/compose/composition-tree',
  'State 与 mutableStateOf': '/docs/compose/state-mutable-state-of',
  'remember 与 rememberSaveable': '/docs/compose/remember-saveable',
  '状态提升（state hoisting）': '/docs/compose/state-hoisting',
  '单向数据流 UDF': '/docs/compose/udf',
  'ViewModel + Compose': '/docs/compose/viewmodel-compose',
  '副作用 API': '/docs/compose/side-effects',
  'rememberCoroutineScope': '/docs/compose/remember-coroutine-scope',
  'rememberUpdatedState': '/docs/compose/remember-updated-state',
  'derivedStateOf': '/docs/compose/derived-state-of',
  'produceState / snapshotFlow': '/docs/compose/produce-state-snapshot-flow',
  '布局基础': '/docs/compose/layout-basics',
  'Modifier 机制': '/docs/compose/modifier-mechanism',
  '常用 Modifier': '/docs/compose/common-modifiers',
  '约束与测量': '/docs/compose/constraints-measurement',
  'LazyColumn / LazyRow': '/docs/compose/lazy-list',
  'LazyVerticalGrid / LazyRow': '/docs/compose/lazy-grid',
  'Lazy 性能要点': '/docs/compose/lazy-performance',
  'Paging 3 集成': '/docs/compose/paging3',
  'Scaffold 骨架': '/docs/compose/scaffold',
  'Material 3 组件': '/docs/compose/material3-components',
  'TopAppBar 与导航': '/docs/compose/top-app-bar',
  'Text 与富文本': '/docs/compose/text-richtext',
  '主题系统': '/docs/compose/theme-system',
  '暗色模式与自定义设计系统': '/docs/compose/dark-theme-design-system',
  '图片加载': '/docs/compose/image-loading',
  '图标': '/docs/compose/icons',
  '属性动画': '/docs/compose/property-animation',
  '显示/隐藏动画': '/docs/compose/visibility-animation',
  'Transition API': '/docs/compose/transition-api',
  '手势处理': '/docs/compose/gestures',
  '拖拽与滑动': '/docs/compose/drag-swipe',
  '滚动容器': '/docs/compose/scroll-containers',
  '输入与焦点': '/docs/compose/input-focus',
  '无障碍支持': '/docs/compose/accessibility',
  '测试标记': '/docs/compose/test-tags',
  'Navigation Compose': '/docs/compose/navigation-compose',
  '状态保存': '/docs/compose/state-saving',
  '重组稳定性': '/docs/compose/recomposition-stability',
  '重组范围与跳过': '/docs/compose/recomposition-scope',
  '强跳过模式': '/docs/compose/strong-skipping',
  '自定义 Layout': '/docs/compose/custom-layout',
  '自定义绘制': '/docs/compose/custom-drawing',
  '窗口适配': '/docs/compose/window-insets',
  '下拉刷新': '/docs/compose/pull-to-refresh',
  '弹层组件': '/docs/compose/dialogs-popups',
  '与 View 互操作': '/docs/compose/view-interop',
  '生命周期感知': '/docs/compose/lifecycle-aware',
  '性能调试': '/docs/compose/performance-profiling',
  '@Preview': '/docs/compose/preview',
  'UI 测试': '/docs/compose/ui-testing',
  '依赖与版本': '/docs/compose/bom-versions',
  // OkHttp
  'OkHttpClient 单例': '/docs/okhttp/client-singleton',
  'Client 配置项': '/docs/okhttp/client-timeouts',
  '重试与连接': '/docs/okhttp/retry-connection',
  'Request / Response 模型': '/docs/okhttp/request-response-model',
  '同步与异步请求': '/docs/okhttp/sync-async',
  '请求取消': '/docs/okhttp/cancel-call',
  '与协程集成': '/docs/okhttp/coroutine-integration',
  '连接池 ConnectionPool': '/docs/okhttp/connection-pool',
  'HTTP/2 与多路复用': '/docs/okhttp/http2-multiplexing',
  '拦截器分类': '/docs/okhttp/interceptor-types',
  '拦截器链': '/docs/okhttp/interceptor-chain',
  '自定义拦截器': '/docs/okhttp/custom-interceptors',
  'HttpLoggingInterceptor': '/docs/okhttp/logging-interceptor',
  '认证 Authenticator': '/docs/okhttp/authenticator',
  'CookieJar': '/docs/okhttp/cookiejar',
  'DNS 与自定义 Dns': '/docs/okhttp/dns',
  'TLS 与证书': '/docs/okhttp/tls-certificates',
  '证书固定': '/docs/okhttp/certificate-pinning',
  '代理与抓包': '/docs/okhttp/proxy-debugging',
  '缓存 Cache': '/docs/okhttp/cache',
  '条件请求': '/docs/okhttp/conditional-requests',
  '压缩': '/docs/okhttp/compression',
  '表单与文件上传': '/docs/okhttp/form-multipart-upload',
  '文件下载': '/docs/okhttp/file-download',
  '重定向': '/docs/okhttp/redirects',
  'WebSocket': '/docs/okhttp/websocket',
  'SSE 流式响应': '/docs/okhttp/sse',
  '响应体必须关闭': '/docs/okhttp/response-body-close',
  '异常体系': '/docs/okhttp/exception-types',
  'EventListener 监控': '/docs/okhttp/event-listener',
  'Dispatcher 并发控制': '/docs/okhttp/dispatcher',
  'MockWebServer 测试': '/docs/okhttp/mockwebserver',
  'Retrofit 集成': '/docs/okhttp/retrofit',
  '序列化方案': '/docs/okhttp/serialization',
  '明文流量与安全配置': '/docs/okhttp/cleartext-security',
  '图片加载链路': '/docs/okhttp/image-pipeline',
  '弱网与重试策略': '/docs/okhttp/weak-network-retry',
  'OkHttp 4 → 5 迁移': '/docs/okhttp/okhttp5-migration',
};

function KnowledgeSection({section}) {
  return (
    <section id={section.id} className={styles.section}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <Heading as="h2" className={styles.sectionTitle}>
            {section.title}
          </Heading>
          <p className={styles.sectionSubtitle}>{section.subtitle}</p>
          <span className={styles.count}>{section.items.length} 项</span>
        </div>
        <ol className={styles.grid}>
          {section.items.map(([name, desc], idx) => {
            const to = detailPaths[name];
            const body = (
              <>
                <span className={styles.index}>{idx + 1}</span>
                <div>
                  <p className={styles.cardTitle}>{name}</p>
                  <p className={styles.cardDesc}>{desc}</p>
                </div>
              </>
            );
            return (
              <li key={name} className={styles.card}>
                {to ? (
                  <Link to={to} className={styles.cardLink}>
                    {body}
                  </Link>
                ) : (
                  body
                )}
              </li>
            );
          })}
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
