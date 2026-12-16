var e = (e, t) => () => (
  t || (e((t = { exports: {} }).exports, t, t.exports), (e = null)),
  t.exports
);
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var t = e((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.portal`),
      r = Symbol.for(`react.fragment`),
      i = Symbol.for(`react.strict_mode`),
      a = Symbol.for(`react.profiler`),
      o = Symbol.for(`react.consumer`),
      s = Symbol.for(`react.context`),
      c = Symbol.for(`react.forward_ref`),
      l = Symbol.for(`react.suspense`),
      u = Symbol.for(`react.memo`),
      d = Symbol.for(`react.lazy`),
      f = Symbol.for(`react.activity`),
      p = Symbol.for(`react.view_transition`),
      m = Symbol.iterator;
    function h(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (m && e[m]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var g = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      _ = Object.assign,
      v = {};
    function y(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g));
    }
    ((y.prototype.isReactComponent = {}),
      (y.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `takes an object of state variables to update or a function which returns an object of state variables.`,
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (y.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      }));
    function b() {}
    b.prototype = y.prototype;
    function x(e, t, n) {
      ((this.props = e),
        (this.context = t),
        (this.refs = v),
        (this.updater = n || g));
    }
    var S = (x.prototype = new b());
    ((S.constructor = x), _(S, y.prototype), (S.isPureReactComponent = !0));
    var ee = Array.isArray;
    function C() {}
    var w = { H: null, A: null, T: null, S: null },
      te = Object.prototype.hasOwnProperty;
    function T(e, n, r) {
      var i = r.ref;
      return {
        $$typeof: t,
        type: e,
        key: n,
        ref: i === void 0 ? null : i,
        props: r,
      };
    }
    function ne(e, t) {
      return T(e.type, t, e.props);
    }
    function re(e) {
      return typeof e == `object` && !!e && e.$$typeof === t;
    }
    function ie(e) {
      var t = { "=": `=0`, ":": `=2` };
      return (
        `$` +
        e.replace(/[=:]/g, function (e) {
          return t[e];
        })
      );
    }
    var ae = /\/+/g;
    function oe(e, t) {
      return typeof e == `object` && e && e.key != null
        ? ie(`` + e.key)
        : t.toString(36);
    }
    function se(e) {
      switch (e.status) {
        case `fulfilled`:
          return e.value;
        case `rejected`:
          throw e.reason;
        default:
          switch (
            (typeof e.status == `string`
              ? e.then(C, C)
              : ((e.status = `pending`),
                e.then(
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `fulfilled`), (e.value = t));
                  },
                  function (t) {
                    e.status === `pending` &&
                      ((e.status = `rejected`), (e.reason = t));
                  },
                )),
            e.status)
          ) {
            case `fulfilled`:
              return e.value;
            case `rejected`:
              throw e.reason;
          }
      }
      throw e;
    }
    function ce(e, r, i, a, o) {
      var s = typeof e;
      (s === `undefined` || s === `boolean`) && (e = null);
      var c = !1;
      if (e === null) c = !0;
      else
        switch (s) {
          case `bigint`:
          case `string`:
          case `number`:
            c = !0;
            break;
          case `object`:
            switch (e.$$typeof) {
              case t:
              case n:
                c = !0;
                break;
              case d:
                return ((c = e._init), ce(c(e._payload), r, i, a, o));
            }
        }
      if (c)
        return (
          (o = o(e)),
          (c = a === `` ? `.` + oe(e, 0) : a),
          ee(o)
            ? ((i = ``),
              c != null && (i = c.replace(ae, `$&/`) + `/`),
              ce(o, r, i, ``, function (e) {
                return e;
              }))
            : o != null &&
              (re(o) &&
                (o = ne(
                  o,
                  i +
                    (o.key == null || (e && e.key === o.key)
                      ? ``
                      : (`` + o.key).replace(ae, `$&/`) + `/`) +
                    c,
                )),
              r.push(o)),
          1
        );
      c = 0;
      var l = a === `` ? `.` : a + `:`;
      if (ee(e))
        for (var u = 0; u < e.length; u++)
          ((a = e[u]), (s = l + oe(a, u)), (c += ce(a, r, i, s, o)));
      else if (((u = h(e)), typeof u == `function`))
        for (e = u.call(e), u = 0; !(a = e.next()).done;)
          ((a = a.value), (s = l + oe(a, u++)), (c += ce(a, r, i, s, o)));
      else if (s === `object`) {
        if (typeof e.then == `function`) return ce(se(e), r, i, a, o);
        throw (
          (r = String(e)),
          Error(
            `Objects are not valid as a React child (found: ` +
              (r === `[object Object]`
                ? `object with keys {` + Object.keys(e).join(`, `) + `}`
                : r) +
              `). If you meant to render a collection of children, use an array instead.`,
          )
        );
      }
      return c;
    }
    function le(e, t, n) {
      if (e == null) return e;
      var r = [],
        i = 0;
      return (
        ce(e, r, ``, ``, function (e) {
          return t.call(n, e, i++);
        }),
        r
      );
    }
    function ue(e) {
      if (e._status === -1) {
        var t = (0, e._result)();
        (t.then(
          function (n) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 1),
              (e._result = n),
              t.status === void 0 && ((t.status = `fulfilled`), (t.value = n)));
          },
          function (n) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 2),
              (e._result = n),
              t.status === void 0 && ((t.status = `rejected`), (t.reason = n)));
          },
        ),
          e._status === -1 && ((e._status = 0), (e._result = t)));
      }
      if (e._status === 1) return e._result.default;
      throw e._result;
    }
    var de =
      typeof reportError == `function`
        ? reportError
        : function (e) {
            if (
              typeof window == `object` &&
              typeof window.ErrorEvent == `function`
            ) {
              var t = new window.ErrorEvent(`error`, {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == `object` && e && typeof e.message == `string`
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == `object` &&
              typeof process.emit == `function`
            ) {
              process.emit(`uncaughtException`, e);
              return;
            }
            console.error(e);
          };
    function E(e) {
      var t = w.T,
        n = {};
      ((n.types = t === null ? null : t.types), (w.T = n));
      try {
        var r = e(),
          i = w.S;
        (i !== null && i(n, r),
          typeof r == `object` &&
            r &&
            typeof r.then == `function` &&
            r.then(C, de));
      } catch (e) {
        de(e);
      } finally {
        (t !== null && n.types !== null && (t.types = n.types), (w.T = t));
      }
    }
    function D(e) {
      var t = w.T;
      if (t !== null) {
        var n = t.types;
        n === null ? (t.types = [e]) : n.indexOf(e) === -1 && n.push(e);
      } else E(D.bind(null, e));
    }
    var O = {
      map: le,
      forEach: function (e, t, n) {
        le(
          e,
          function () {
            t.apply(this, arguments);
          },
          n,
        );
      },
      count: function (e) {
        var t = 0;
        return (
          le(e, function () {
            t++;
          }),
          t
        );
      },
      toArray: function (e) {
        return (
          le(e, function (e) {
            return e;
          }) || []
        );
      },
      only: function (e) {
        if (!re(e))
          throw Error(
            `React.Children.only expected to receive a single React element child.`,
          );
        return e;
      },
    };
    ((e.Activity = f),
      (e.Children = O),
      (e.Component = y),
      (e.Fragment = r),
      (e.Profiler = a),
      (e.PureComponent = x),
      (e.StrictMode = i),
      (e.Suspense = l),
      (e.ViewTransition = p),
      (e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w),
      (e.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function (e) {
          return w.H.useMemoCache(e);
        },
      }),
      (e.addTransitionType = D),
      (e.cache = function (e) {
        return function () {
          return e.apply(null, arguments);
        };
      }),
      (e.cacheSignal = function () {
        return null;
      }),
      (e.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(
            `The argument must be a React element, but you passed ` + e + `.`,
          );
        var r = _({}, e.props),
          i = e.key;
        if (t != null)
          for (a in (t.key !== void 0 && (i = `` + t.key), t))
            !te.call(t, a) ||
              a === `key` ||
              a === `__self` ||
              a === `__source` ||
              (a === `ref` && t.ref === void 0) ||
              (r[a] = t[a]);
        var a = arguments.length - 2;
        if (a === 1) r.children = n;
        else if (1 < a) {
          for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
          r.children = o;
        }
        return T(e.type, i, r);
      }),
      (e.createContext = function (e) {
        return (
          (e = {
            $$typeof: s,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
          }),
          (e.Provider = e),
          (e.Consumer = { $$typeof: o, _context: e }),
          e
        );
      }),
      (e.createElement = function (e, t, n) {
        var r,
          i = {},
          a = null;
        if (t != null)
          for (r in (t.key !== void 0 && (a = `` + t.key), t))
            te.call(t, r) &&
              r !== `key` &&
              r !== `__self` &&
              r !== `__source` &&
              (i[r] = t[r]);
        var o = arguments.length - 2;
        if (o === 1) i.children = n;
        else if (1 < o) {
          for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
          i.children = s;
        }
        if (e && e.defaultProps)
          for (r in ((o = e.defaultProps), o)) i[r] === void 0 && (i[r] = o[r]);
        return T(e, a, i);
      }),
      (e.createRef = function () {
        return { current: null };
      }),
      (e.forwardRef = function (e) {
        return { $$typeof: c, render: e };
      }),
      (e.isValidElement = re),
      (e.lazy = function (e) {
        return {
          $$typeof: d,
          _payload: { _status: -1, _result: e },
          _init: ue,
        };
      }),
      (e.memo = function (e, t) {
        return { $$typeof: u, type: e, compare: t === void 0 ? null : t };
      }),
      (e.startTransition = E),
      (e.unstable_useCacheRefresh = function () {
        return w.H.useCacheRefresh();
      }),
      (e.use = function (e) {
        return w.H.use(e);
      }),
      (e.useActionState = function (e, t, n) {
        return w.H.useActionState(e, t, n);
      }),
      (e.useCallback = function (e, t) {
        return w.H.useCallback(e, t);
      }),
      (e.useContext = function (e) {
        return w.H.useContext(e);
      }),
      (e.useDebugValue = function () {}),
      (e.useDeferredValue = function (e, t) {
        return w.H.useDeferredValue(e, t);
      }),
      (e.useEffect = function (e, t) {
        return w.H.useEffect(e, t);
      }),
      (e.useEffectEvent = function (e) {
        return w.H.useEffectEvent(e);
      }),
      (e.useId = function () {
        return w.H.useId();
      }),
      (e.useImperativeHandle = function (e, t, n) {
        return w.H.useImperativeHandle(e, t, n);
      }),
      (e.useInsertionEffect = function (e, t) {
        return w.H.useInsertionEffect(e, t);
      }),
      (e.useLayoutEffect = function (e, t) {
        return w.H.useLayoutEffect(e, t);
      }),
      (e.useMemo = function (e, t) {
        return w.H.useMemo(e, t);
      }),
      (e.useOptimistic = function (e, t) {
        return w.H.useOptimistic(e, t);
      }),
      (e.useReducer = function (e, t, n) {
        return w.H.useReducer(e, t, n);
      }),
      (e.useRef = function (e) {
        return w.H.useRef(e);
      }),
      (e.useState = function (e) {
        return w.H.useState(e);
      }),
      (e.useSyncExternalStore = function (e, t, n) {
        return w.H.useSyncExternalStore(e, t, n);
      }),
      (e.useTransition = function () {
        return w.H.useTransition();
      }),
      (e.version = `19.3.1`));
  }),
  n = e((e, n) => {
    n.exports = t();
  }),
  r = e((e) => {
    function t(e, t) {
      var n = e.length;
      for (e.push(t); 0 < n;) {
        var r = (n - 1) >>> 1,
          a = e[r];
        if (0 < i(a, t)) ((e[r] = t), (e[n] = a), (n = r));
        else break;
      }
    }
    function n(e) {
      return e.length === 0 ? null : e[0];
    }
    function r(e) {
      if (e.length === 0) return null;
      var t = e[0],
        n = e.pop();
      if (n !== t) {
        e[0] = n;
        for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
          var s = 2 * (r + 1) - 1,
            c = e[s],
            l = s + 1,
            u = e[l];
          if (0 > i(c, n))
            l < a && 0 > i(u, c)
              ? ((e[r] = u), (e[l] = n), (r = l))
              : ((e[r] = c), (e[s] = n), (r = s));
          else if (l < a && 0 > i(u, n)) ((e[r] = u), (e[l] = n), (r = l));
          else break;
        }
      }
      return t;
    }
    function i(e, t) {
      var n = e.sortIndex - t.sortIndex;
      return n === 0 ? e.id - t.id : n;
    }
    if (
      ((e.unstable_now = void 0),
      typeof performance == `object` && typeof performance.now == `function`)
    ) {
      var a = performance;
      e.unstable_now = function () {
        return a.now();
      };
    } else {
      var o = Date,
        s = o.now();
      e.unstable_now = function () {
        return o.now() - s;
      };
    }
    var c = [],
      l = [],
      u = 1,
      d = null,
      f = 3,
      p = !1,
      m = !1,
      h = !1,
      g = !1,
      _ = typeof setTimeout == `function` ? setTimeout : null,
      v = typeof clearTimeout == `function` ? clearTimeout : null,
      y = typeof setImmediate < `u` ? setImmediate : null;
    function b(e) {
      for (var i = n(l); i !== null;) {
        if (i.callback === null) r(l);
        else if (i.startTime <= e)
          (r(l), (i.sortIndex = i.expirationTime), t(c, i));
        else break;
        i = n(l);
      }
    }
    function x(e) {
      if (((h = !1), b(e), !m)) {
        if (n(c) !== null) ((m = !0), S || ((S = !0), ne()));
        else {
          var t = n(l);
          t !== null && ae(x, t.startTime - e);
        }
      }
    }
    var S = !1,
      ee = -1,
      C = 5,
      w = -1;
    function te() {
      return g ? !0 : !(e.unstable_now() - w < C);
    }
    function T() {
      if (((g = !1), S)) {
        var t = e.unstable_now();
        w = t;
        var i = !0;
        try {
          e: {
            ((m = !1), h && ((h = !1), v(ee), (ee = -1)), (p = !0));
            var a = f;
            try {
              t: {
                for (
                  b(t), d = n(c);
                  d !== null && !(d.expirationTime > t && te());
                ) {
                  var o = d.callback;
                  if (typeof o == `function`) {
                    ((d.callback = null), (f = d.priorityLevel));
                    var s = o(d.expirationTime <= t);
                    if (((t = e.unstable_now()), typeof s == `function`)) {
                      ((d.callback = s), b(t), (i = !0));
                      break t;
                    }
                    (d === n(c) && r(c), b(t));
                  } else r(c);
                  d = n(c);
                }
                if (d !== null) i = !0;
                else {
                  var u = n(l);
                  (u !== null && ae(x, u.startTime - t), (i = !1));
                }
              }
              break e;
            } finally {
              ((d = null), (f = a), (p = !1));
            }
            i = void 0;
          }
        } finally {
          i ? ne() : (S = !1);
        }
      }
    }
    var ne;
    if (typeof y == `function`)
      ne = function () {
        y(T);
      };
    else if (typeof MessageChannel < `u`) {
      var re = new MessageChannel(),
        ie = re.port2;
      ((re.port1.onmessage = T),
        (ne = function () {
          ie.postMessage(null);
        }));
    } else
      ne = function () {
        _(T, 0);
      };
    function ae(t, n) {
      ee = _(function () {
        t(e.unstable_now());
      }, n);
    }
    ((e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (e.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`,
            )
          : (C = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_next = function (e) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = f;
        }
        var n = f;
        f = t;
        try {
          return e();
        } finally {
          f = n;
        }
      }),
      (e.unstable_requestPaint = function () {
        g = !0;
      }),
      (e.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = f;
        f = e;
        try {
          return t();
        } finally {
          f = n;
        }
      }),
      (e.unstable_scheduleCallback = function (r, i, a) {
        var o = e.unstable_now();
        switch (
          (typeof a == `object` && a
            ? ((a = a.delay), (a = typeof a == `number` && 0 < a ? o + a : o))
            : (a = o),
          r)
        ) {
          case 1:
            var s = -1;
            break;
          case 2:
            s = 250;
            break;
          case 5:
            s = 0x3fffffff;
            break;
          case 4:
            s = 1e4;
            break;
          default:
            s = 5e3;
        }
        return (
          (s = a + s),
          (r = {
            id: u++,
            callback: i,
            priorityLevel: r,
            startTime: a,
            expirationTime: s,
            sortIndex: -1,
          }),
          a > o
            ? ((r.sortIndex = a),
              t(l, r),
              n(c) === null &&
                r === n(l) &&
                (h ? (v(ee), (ee = -1)) : (h = !0), ae(x, a - o)))
            : ((r.sortIndex = s),
              t(c, r),
              m || p || ((m = !0), S || ((S = !0), ne()))),
          r
        );
      }),
      (e.unstable_shouldYield = te),
      (e.unstable_wrapCallback = function (e) {
        var t = f;
        return function () {
          var n = f;
          f = t;
          try {
            return e.apply(this, arguments);
          } finally {
            f = n;
          }
        };
      }));
  }),
  i = e((e, t) => {
    t.exports = r();
  }),
  a = e((e) => {
    var t = n();
    function r(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function i() {}
    var a = {
        d: {
          f: i,
          r: function () {
            throw Error(r(522));
          },
          D: i,
          C: i,
          L: i,
          m: i,
          X: i,
          S: i,
          M: i,
        },
        p: 0,
        findDOMNode: null,
      },
      o = Symbol.for(`react.portal`),
      s = Symbol.for(`react.recoverable`),
      c = Symbol.for(`react.optimistic_key`);
    function l(e, t, n) {
      var r =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: o,
        key: r == null ? null : r === c ? c : `` + r,
        children: e,
        containerInfo: t,
        implementation: n,
      };
    }
    var u = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function d(e, t) {
      if (e === `font`) return ``;
      if (typeof t == `string`) return t === `use-credentials` ? t : ``;
    }
    ((e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a),
      (e.browser = function (e) {
        return { $$typeof: s, _reason: e };
      }),
      (e.createPortal = function (e, t) {
        var n =
          2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11))
          throw Error(r(299));
        return l(e, t, null, n);
      }),
      (e.flushSync = function (e) {
        var t = u.T,
          n = a.p;
        try {
          if (((u.T = null), (a.p = 2), e)) return e();
        } finally {
          ((u.T = t), (a.p = n), a.d.f());
        }
      }),
      (e.preconnect = function (e, t) {
        typeof e == `string` &&
          (t
            ? ((t = t.crossOrigin),
              (t =
                typeof t == `string`
                  ? t === `use-credentials`
                    ? t
                    : ``
                  : void 0))
            : (t = null),
          a.d.C(e, t));
      }),
      (e.prefetchDNS = function (e) {
        typeof e == `string` && a.d.D(e);
      }),
      (e.preinit = function (e, t) {
        if (typeof e == `string` && t && typeof t.as == `string`) {
          var n = t.as,
            r = d(n, t.crossOrigin),
            i = typeof t.integrity == `string` ? t.integrity : void 0,
            o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
          n === `style`
            ? a.d.S(
                e,
                typeof t.precedence == `string` ? t.precedence : void 0,
                { crossOrigin: r, integrity: i, fetchPriority: o },
              )
            : n === `script` &&
              a.d.X(e, {
                crossOrigin: r,
                integrity: i,
                fetchPriority: o,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              });
        }
      }),
      (e.preinitModule = function (e, t) {
        if (typeof e == `string`) {
          if (typeof t == `object` && t) {
            if (t.as == null || t.as === `script`) {
              var n = d(t.as, t.crossOrigin);
              a.d.M(e, {
                crossOrigin: n,
                integrity:
                  typeof t.integrity == `string` ? t.integrity : void 0,
                nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                fetchPriority:
                  typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
              });
            }
          } else t ?? a.d.M(e);
        }
      }),
      (e.preload = function (e, t) {
        if (
          typeof e == `string` &&
          typeof t == `object` &&
          t &&
          typeof t.as == `string`
        ) {
          var n = t.as,
            r = d(n, t.crossOrigin);
          a.d.L(e, n, {
            crossOrigin: r,
            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
            nonce: typeof t.nonce == `string` ? t.nonce : void 0,
            type: typeof t.type == `string` ? t.type : void 0,
            fetchPriority:
              typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            referrerPolicy:
              typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
            imageSrcSet:
              typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
            imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
            media: typeof t.media == `string` ? t.media : void 0,
          });
        }
      }),
      (e.preloadModule = function (e, t) {
        if (typeof e == `string`) {
          if (t) {
            var n = d(t.as, t.crossOrigin);
            a.d.m(e, {
              as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
              crossOrigin: n,
              integrity: typeof t.integrity == `string` ? t.integrity : void 0,
              nonce: typeof t.nonce == `string` ? t.nonce : void 0,
              fetchPriority:
                typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
            });
          } else a.d.m(e);
        }
      }),
      (e.requestFormReset = function (e) {
        a.d.r(e);
      }),
      (e.unstable_batchedUpdates = function (e, t) {
        return e(t);
      }),
      (e.useFormState = function (e, t, n) {
        return u.H.useFormState(e, t, n);
      }),
      (e.useFormStatus = function () {
        return u.H.useHostTransitionStatus();
      }),
      (e.version = `19.3.1`));
  }),
  o = e((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = a()));
  }),
  s = e((e) => {
    var t = i(),
      r = n(),
      a = o();
    function s(e) {
      var t = `https://react.dev/errors/` + e;
      if (1 < arguments.length) {
        t += `?args[]=` + encodeURIComponent(arguments[1]);
        for (var n = 2; n < arguments.length; n++)
          t += `&args[]=` + encodeURIComponent(arguments[n]);
      }
      return (
        `Minified React error #` +
        e +
        `; visit ` +
        t +
        ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
      );
    }
    function c(e) {
      return !(
        !e ||
        (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
      );
    }
    function l(e) {
      for (var t = e, n = t; n && !n.alternate;)
        ((t = n), t.flags & 4098 && (e = t.return), (n = t.return));
      for (; t.return;) t = t.return;
      return t.tag === 3 ? e : null;
    }
    function u(e) {
      if (e.tag === 13) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function d(e) {
      if (e.tag === 31) {
        var t = e.memoizedState;
        if (
          (t === null &&
            ((e = e.alternate), e !== null && (t = e.memoizedState)),
          t !== null)
        )
          return t.dehydrated;
      }
      return null;
    }
    function f(e) {
      if (l(e) !== e) throw Error(s(188));
    }
    function p(e) {
      var t = e.alternate;
      if (!t) {
        if (((t = l(e)), t === null)) throw Error(s(188));
        return t === e ? e : null;
      }
      for (var n = e, r = t; ;) {
        var i = n.return;
        if (i === null) break;
        var a = i.alternate;
        if (a === null) {
          if (((r = i.return), r !== null)) {
            n = r;
            continue;
          }
          break;
        }
        if (i.child === a.child) {
          for (a = i.child; a;) {
            if (a === n) return (f(i), e);
            if (a === r) return (f(i), t);
            a = a.sibling;
          }
          throw Error(s(188));
        }
        if (n.return !== r.return) ((n = i), (r = a));
        else {
          for (var o = !1, c = i.child; c;) {
            if (c === n) {
              ((o = !0), (n = i), (r = a));
              break;
            }
            if (c === r) {
              ((o = !0), (r = i), (n = a));
              break;
            }
            c = c.sibling;
          }
          if (!o) {
            for (c = a.child; c;) {
              if (c === n) {
                ((o = !0), (n = a), (r = i));
                break;
              }
              if (c === r) {
                ((o = !0), (r = a), (n = i));
                break;
              }
              c = c.sibling;
            }
            if (!o) throw Error(s(189));
          }
        }
        if (n.alternate !== r) throw Error(s(190));
      }
      if (n.tag !== 3) throw Error(s(188));
      return n.stateNode.current === n ? e : t;
    }
    function m(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e;
      for (e = e.child; e !== null;) {
        if (((t = m(e)), t !== null)) return t;
        e = e.sibling;
      }
      return null;
    }
    function h(e, t, n, r, i, a) {
      for (; e !== null;) {
        if (
          ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a)) ||
          ((e.tag !== 22 || e.memoizedState === null) &&
            (t || (e.tag !== 5 && e.tag !== 27)) &&
            h(e.child, t, n, r, i, a))
        )
          return !0;
        e = e.sibling;
      }
      return !1;
    }
    function g(e) {
      for (e = e.return; e !== null;) {
        if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
        e = e.return;
      }
      return null;
    }
    function _(e) {
      var t = !1;
      for (
        e = e.return;
        e !== null &&
        (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);
      )
        e = e.return;
      return t;
    }
    function v(e) {
      var t = [null, null],
        n = g(e);
      return (n === null || y(t, e, n.child, { foundSelf: !1 }), t);
    }
    function y(e, t, n, r) {
      for (; n !== null;) {
        if (n === t) r.foundSelf = !0;
        else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
          if (r.foundSelf) return ((e[1] = n), !0);
          e[0] = n;
        } else if (
          (n.tag !== 22 || n.memoizedState === null) &&
          y(e, t, n.child, r)
        )
          return !0;
        n = n.sibling;
      }
      return !1;
    }
    function b(e) {
      switch (e.tag) {
        case 5:
        case 27:
        case 6:
          return e.stateNode;
        case 3:
          return e.stateNode.containerInfo;
        default:
          throw Error(s(559));
      }
    }
    var x = null,
      S = null;
    function ee(e, t, n) {
      return e === n || (e === t && ((x = e), !0));
    }
    function C(e, t, n) {
      return e === n ? ((S = e), !1) : e === t && (S !== null && (x = e), !0);
    }
    function w(e) {
      if (e === null) return null;
      do e = e === null ? null : e.return;
      while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
      return e || null;
    }
    function te(e, t, n) {
      for (var r = 0, i = e; i; i = n(i)) r++;
      i = 0;
      for (var a = t; a; a = n(a)) i++;
      for (; 0 < r - i;) ((e = n(e)), r--);
      for (; 0 < i - r;) ((t = n(t)), i--);
      for (; r--;) {
        if (e === t || (t !== null && e === t.alternate)) return e;
        ((e = n(e)), (t = n(t)));
      }
      return null;
    }
    var T = Object.assign,
      ne = Symbol.for(`react.element`),
      re = Symbol.for(`react.transitional.element`),
      ie = Symbol.for(`react.portal`),
      ae = Symbol.for(`react.fragment`),
      oe = Symbol.for(`react.strict_mode`),
      se = Symbol.for(`react.profiler`),
      ce = Symbol.for(`react.consumer`),
      le = Symbol.for(`react.context`),
      ue = Symbol.for(`react.forward_ref`),
      de = Symbol.for(`react.suspense`),
      E = Symbol.for(`react.suspense_list`),
      D = Symbol.for(`react.memo`),
      O = Symbol.for(`react.lazy`),
      fe = Symbol.for(`react.activity`),
      k = Symbol.for(`react.legacy_hidden`),
      A = Symbol.for(`react.memo_cache_sentinel`),
      pe = Symbol.for(`react.view_transition`),
      me = Symbol.for(`react.recoverable`),
      j = Symbol.iterator;
    function he(e) {
      return typeof e != `object` || !e
        ? null
        : ((e = (j && e[j]) || e[`@@iterator`]),
          typeof e == `function` ? e : null);
    }
    var ge = Symbol.for(`react.client.reference`);
    function M(e) {
      if (e == null) return null;
      if (typeof e == `function`)
        return e.$$typeof === ge ? null : e.displayName || e.name || null;
      if (typeof e == `string`) return e;
      switch (e) {
        case ae:
          return `Fragment`;
        case se:
          return `Profiler`;
        case oe:
          return `StrictMode`;
        case de:
          return `Suspense`;
        case E:
          return `SuspenseList`;
        case fe:
          return `Activity`;
        case pe:
          return `ViewTransition`;
      }
      if (typeof e == `object`)
        switch (e.$$typeof) {
          case ie:
            return `Portal`;
          case le:
            return e.displayName || `Context`;
          case ce:
            return (e._context.displayName || `Context`) + `.Consumer`;
          case ue:
            var t = e.render;
            return (
              (e = e.displayName),
              e ||
                ((e = t.displayName || t.name || ``),
                (e = e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
              e
            );
          case D:
            return (
              (t = e.displayName || null),
              t === null ? M(e.type) || `Memo` : t
            );
          case O:
            ((t = e._payload), (e = e._init));
            try {
              return M(e(t));
            } catch {}
        }
      return null;
    }
    var _e = Array.isArray,
      N = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      P = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      ve = { pending: !1, data: null, method: null, action: null },
      ye = [],
      be = -1;
    function xe(e) {
      return { current: e };
    }
    function Se(e) {
      0 > be || ((e.current = ye[be]), (ye[be] = null), be--);
    }
    function F(e, t) {
      (be++, (ye[be] = e.current), (e.current = t));
    }
    var Ce = xe(null),
      we = xe(null),
      Te = xe(null),
      Ee = xe(null);
    function De(e, t) {
      switch ((F(Te, t), F(we, e), F(Ce, null), t.nodeType)) {
        case 9:
        case 11:
          e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
          break;
        default:
          if (((e = t.tagName), (t = t.namespaceURI)))
            ((t = up(t)), (e = dp(t, e)));
          else
            switch (e) {
              case `svg`:
                e = 1;
                break;
              case `math`:
                e = 2;
                break;
              default:
                e = 0;
            }
      }
      (Se(Ce), F(Ce, e));
    }
    function Oe() {
      (Se(Ce), Se(we), Se(Te));
    }
    function I(e) {
      var t = e.memoizedState;
      (t !== null && ((sh._currentValue = t.memoizedState), F(Ee, e)),
        (t = Ce.current));
      var n = dp(t, e.type);
      t !== n && (F(we, e), F(Ce, n));
    }
    function ke(e) {
      (we.current === e && (Se(Ce), Se(we)),
        Ee.current === e && (Se(Ee), (sh._currentValue = ve)));
    }
    var Ae, je;
    function Me(e) {
      if (Ae === void 0)
        try {
          throw Error();
        } catch (e) {
          var t = e.stack.trim().match(/\n( *(at )?)/);
          ((Ae = (t && t[1]) || ``),
            (je =
              -1 <
              e.stack.indexOf(`
    at`)
                ? ` (<anonymous>)`
                : -1 < e.stack.indexOf(`@`)
                  ? `@unknown:0:0`
                  : ``));
        }
      return (
        `
` +
        Ae +
        e +
        je
      );
    }
    var Ne = !1;
    function Pe(e, t) {
      if (!e || Ne) return ``;
      Ne = !0;
      var n = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var r = {
          DetermineComponentFrameRoot: function () {
            try {
              if (t) {
                var n = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(n.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == `object` && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(n, []);
                  } catch (e) {
                    var r = e;
                  }
                  Reflect.construct(e, [], n);
                } else {
                  try {
                    n.call();
                  } catch (e) {
                    r = e;
                  }
                  n = !1;
                  try {
                    var i = Object.getOwnPropertyDescriptor(
                      e.prototype,
                      `props`,
                    );
                    (Object.defineProperty(e.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (n = !0),
                      new e());
                  } finally {
                    n &&
                      (i === void 0
                        ? delete e.prototype.props
                        : Object.defineProperty(e.prototype, "props", i));
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (e) {
                  r = e;
                }
                (n = e()) &&
                  typeof n.catch == `function` &&
                  n.catch(function () {});
              }
            } catch (e) {
              if (e && r && typeof e.stack == `string`)
                return [e.stack, r.stack];
            }
            return [null, null];
          },
        };
        r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
        var i = Object.getOwnPropertyDescriptor(
          r.DetermineComponentFrameRoot,
          `name`,
        );
        i &&
          i.configurable &&
          Object.defineProperty(r.DetermineComponentFrameRoot, "name", {
            value: `DetermineComponentFrameRoot`,
          });
        var a = r.DetermineComponentFrameRoot(),
          o = a[0],
          s = a[1];
        if (o && s) {
          var c = o.split(`
`),
            l = s.split(`
`);
          for (
            i = r = 0;
            r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);
          )
            r++;
          for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);)
            i++;
          if (r === c.length || i === l.length)
            for (
              r = c.length - 1, i = l.length - 1;
              1 <= r && 0 <= i && c[r] !== l[i];
            )
              i--;
          for (; 1 <= r && 0 <= i; r--, i--)
            if (c[r] !== l[i]) {
              if (r !== 1 || i !== 1)
                do
                  if ((r--, i--, 0 > i || c[r] !== l[i])) {
                    var u =
                      `
` + c[r].replace(` at new `, ` at `);
                    return (
                      e.displayName &&
                        u.includes(`<anonymous>`) &&
                        (u = u.replace(`<anonymous>`, e.displayName)),
                      u
                    );
                  }
                while (1 <= r && 0 <= i);
              break;
            }
        }
      } finally {
        ((Ne = !1), (Error.prepareStackTrace = n));
      }
      return (n = e ? e.displayName || e.name : ``) ? Me(n) : ``;
    }
    function Fe(e, t) {
      switch (e.tag) {
        case 26:
        case 27:
        case 5:
          return Me(e.type);
        case 16:
          return Me(`Lazy`);
        case 13:
          return e.child !== t && t !== null
            ? Me(`Suspense Fallback`)
            : Me(`Suspense`);
        case 19:
          return Me(`SuspenseList`);
        case 0:
        case 15:
          return Pe(e.type, !1);
        case 11:
          return Pe(e.type.render, !1);
        case 1:
          return Pe(e.type, !0);
        case 31:
          return Me(`Activity`);
        case 30:
          return Me(`ViewTransition`);
        default:
          return ``;
      }
    }
    function Ie(e) {
      try {
        var t = ``,
          n = null;
        do ((t += Fe(e, n)), (n = e), (e = e.return));
        while (e);
        return t;
      } catch (e) {
        return (
          `
Error generating stack: ` +
          e.message +
          `
` +
          e.stack
        );
      }
    }
    var Le = Object.prototype.hasOwnProperty,
      Re = t.unstable_scheduleCallback,
      ze = t.unstable_cancelCallback,
      Be = t.unstable_shouldYield,
      Ve = t.unstable_requestPaint,
      He = t.unstable_now,
      Ue = t.unstable_getCurrentPriorityLevel,
      We = t.unstable_ImmediatePriority,
      Ge = t.unstable_UserBlockingPriority,
      Ke = t.unstable_NormalPriority,
      qe = t.unstable_LowPriority,
      Je = t.unstable_IdlePriority,
      Ye = t.log,
      Xe = t.unstable_setDisableYieldValue,
      Ze = null,
      Qe = null;
    function $e(e) {
      if (
        (typeof Ye == `function` && Xe(e),
        Qe && typeof Qe.setStrictMode == `function`)
      )
        try {
          Qe.setStrictMode(Ze, e);
        } catch {}
    }
    var et = Math.clz32 ? Math.clz32 : rt,
      tt = Math.log,
      nt = Math.LN2;
    function rt(e) {
      return ((e >>>= 0), e === 0 ? 32 : (31 - ((tt(e) / nt) | 0)) | 0);
    }
    var it = 256,
      at = 262144,
      ot = 4194304;
    function st(e) {
      var t = e & 42;
      if (t !== 0) return t;
      switch (e & -e) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return e & -e;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return e & 62914560;
        case 67108864:
          return 67108864;
        case 0x8000000:
          return 0x8000000;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 0x40000000:
          return 0;
        default:
          return e;
      }
    }
    function ct(e, t, n) {
      var r = e.pendingLanes;
      if (r === 0) return 0;
      var i = 0,
        a = e.suspendedLanes,
        o = e.pingedLanes;
      e = e.warmLanes;
      var s = r & 0x7ffffff;
      return (
        s === 0
          ? ((s = r & ~a),
            s === 0
              ? o === 0
                ? n || ((n = r & ~e), n !== 0 && (i = st(n)))
                : (i = st(o))
              : (i = st(s)))
          : ((r = s & ~a),
            r === 0
              ? ((o &= s),
                o === 0
                  ? n || ((n = s & ~e), n !== 0 && (i = st(n)))
                  : (i = st(o)))
              : (i = st(r))),
        i === 0
          ? 0
          : t !== 0 &&
              t !== i &&
              (t & a) === 0 &&
              ((a = i & -i), (n = t & -t), a >= n || (a === 32 && n & 4194048))
            ? t
            : i
      );
    }
    function lt(e, t) {
      return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
    }
    function ut(e, t) {
      t & 8 && (t |= t & 32);
      var n = e.entangledLanes;
      if (n !== 0)
        for (e = e.entanglements, n &= t; 0 < n;) {
          var r = 31 - et(n),
            i = 1 << r;
          ((t |= e[r]), (n &= ~i));
        }
      return t;
    }
    function dt(e, t) {
      switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return t + 5e3;
        default:
          return -1;
      }
    }
    function ft() {
      var e = ot;
      return ((ot <<= 1), !(ot & 62914560) && (ot = 4194304), e);
    }
    function pt(e) {
      for (var t = [], n = 0; 31 > n; n++) t.push(e);
      return t;
    }
    function mt(e, t) {
      ((e.pendingLanes |= t),
        t !== 268435456 &&
          ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
    }
    function ht(e, t, n, r, i, a) {
      var o = e.pendingLanes;
      ((e.pendingLanes = n),
        (e.suspendedLanes = 0),
        (e.pingedLanes = 0),
        (e.warmLanes = 0),
        (e.expiredLanes &= n),
        (e.entangledLanes &= n),
        (e.errorRecoveryDisabledLanes &= n),
        (e.shellSuspendCounter = 0));
      var s = e.entanglements,
        c = e.expirationTimes,
        l = e.hiddenUpdates;
      for (n = o & ~n; 0 < n;) {
        var u = 31 - et(n),
          d = 1 << u;
        ((s[u] = 0), (c[u] = -1));
        var f = l[u];
        if (f !== null)
          for (l[u] = null, u = 0; u < f.length; u++) {
            var p = f[u];
            p !== null && (p.lane &= -536870913);
          }
        n &= ~d;
      }
      (r !== 0 && gt(e, r, 0),
        a !== 0 &&
          i === 0 &&
          e.tag !== 0 &&
          (e.suspendedLanes |= a & ~(o & ~t)));
    }
    function gt(e, t, n) {
      ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
      var r = 31 - et(t);
      ((e.entangledLanes |= t),
        (e.entanglements[r] = e.entanglements[r] | 0x40000000 | (n & 261930)));
    }
    function _t(e, t) {
      var n = (e.entangledLanes |= t);
      for (e = e.entanglements; n;) {
        var r = 31 - et(n),
          i = 1 << r;
        ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
      }
    }
    function vt(e, t) {
      var n = t & -t;
      return (
        (n = n & 42 ? 1 : yt(n)),
        (n & (e.suspendedLanes | t)) === 0 ? n : 0
      );
    }
    function yt(e) {
      switch (e) {
        case 2:
          e = 1;
          break;
        case 8:
          e = 4;
          break;
        case 32:
          e = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          e = 128;
          break;
        case 268435456:
          e = 0x8000000;
          break;
        default:
          e = 0;
      }
      return e;
    }
    function bt(e) {
      return (
        (e &= -e),
        2 < e ? (8 < e ? (e & 0x7ffffff ? 32 : 268435456) : 8) : 2
      );
    }
    function xt() {
      var e = P.p;
      return e === 0 ? ((e = window.event), e === void 0 ? 32 : Ch(e.type)) : e;
    }
    function St(e, t) {
      var n = P.p;
      try {
        return ((P.p = e), t());
      } finally {
        P.p = n;
      }
    }
    var Ct = Math.random().toString(36).slice(2),
      wt = `__reactFiber$` + Ct,
      Tt = `__reactProps$` + Ct,
      Et = `__reactContainer$` + Ct,
      Dt = `__reactEvents$` + Ct,
      Ot = `__reactListeners$` + Ct,
      kt = `__reactHandles$` + Ct,
      At = `__reactResources$` + Ct,
      jt = `__reactMarker$` + Ct,
      Mt = `__reactLoad$` + Ct;
    function Nt(e) {
      (delete e[wt], delete e[Tt], delete e[Ot], delete e[kt]);
    }
    function Pt(e) {
      var t;
      if ((t = e[wt])) return t;
      for (var n = e.parentNode; n;) {
        if ((t = n[Et] || n[wt])) {
          if (
            ((n = t.alternate),
            t.child !== null || (n !== null && n.child !== null))
          )
            for (e = fm(e); e !== null;) {
              if ((n = e[wt])) return n;
              e = fm(e);
            }
          return t;
        }
        ((e = n), (n = e.parentNode));
      }
      return null;
    }
    function Ft(e) {
      if ((e = e[wt] || e[Et])) {
        var t = e.tag;
        if (
          t === 5 ||
          t === 6 ||
          t === 13 ||
          t === 31 ||
          t === 26 ||
          t === 27 ||
          t === 3
        )
          return e;
      }
      return null;
    }
    function It(e) {
      var t = e.tag;
      if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
      throw Error(s(33));
    }
    function Lt(e) {
      var t = e[At];
      return (
        t ||
          (t = e[At] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        t
      );
    }
    function Rt(e) {
      e[jt] = !0;
    }
    function zt(e) {
      e[Mt] = void 0;
    }
    var Bt = new Set(),
      Vt = {};
    function Ht(e, t) {
      (Ut(e, t), Ut(e + `Capture`, t));
    }
    function Ut(e, t) {
      for (Vt[e] = t, e = 0; e < t.length; e++) Bt.add(t[e]);
    }
    var Wt = RegExp(
        `^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
      ),
      Gt = {},
      Kt = {};
    function qt(e) {
      return Le.call(Kt, e)
        ? !0
        : Le.call(Gt, e)
          ? !1
          : Wt.test(e)
            ? (Kt[e] = !0)
            : ((Gt[e] = !0), !1);
    }
    var L = !1;
    function Jt() {
      var e = L;
      return ((L = !1), e);
    }
    function Yt(e, t, n) {
      if (qt(t)) {
        if (n === null) e.removeAttribute(t);
        else {
          switch (typeof n) {
            case `undefined`:
            case `function`:
            case `symbol`:
              e.removeAttribute(t);
              return;
            case `boolean`:
              var r = t.toLowerCase().slice(0, 5);
              if (r !== `data-` && r !== `aria-`) {
                e.removeAttribute(t);
                return;
              }
          }
          e.setAttribute(t, n);
        }
      }
    }
    function Xt(e, t, n) {
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(t);
            return;
        }
        e.setAttribute(t, n);
      }
    }
    function Zt(e, t, n, r) {
      if (r === null) e.removeAttribute(n);
      else {
        switch (typeof r) {
          case `undefined`:
          case `function`:
          case `symbol`:
          case `boolean`:
            e.removeAttribute(n);
            return;
        }
        e.setAttributeNS(t, n, r);
      }
    }
    function Qt(e) {
      switch (typeof e) {
        case `bigint`:
        case `boolean`:
        case `number`:
        case `string`:
        case `undefined`:
        case `object`:
          return e;
        default:
          return ``;
      }
    }
    function $t(e) {
      var t = e.type;
      return (
        (e = e.nodeName) &&
        e.toLowerCase() === `input` &&
        (t === `checkbox` || t === `radio`)
      );
    }
    function en(e, t, n) {
      var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
      if (
        !e.hasOwnProperty(t) &&
        r !== void 0 &&
        typeof r.get == `function` &&
        typeof r.set == `function`
      ) {
        var i = r.get,
          a = r.set;
        return (
          Object.defineProperty(e, t, {
            configurable: !0,
            get: function () {
              return i.call(this);
            },
            set: function (e) {
              ((n = `` + e), a.call(this, e));
            },
          }),
          Object.defineProperty(e, t, { enumerable: r.enumerable }),
          {
            getValue: function () {
              return n;
            },
            setValue: function (e) {
              n = `` + e;
            },
            stopTracking: function () {
              ((e._valueTracker = null), delete e[t]);
            },
          }
        );
      }
    }
    function tn(e) {
      if (!e._valueTracker) {
        var t = $t(e) ? `checked` : `value`;
        e._valueTracker = en(e, t, `` + e[t]);
      }
    }
    function nn(e) {
      if (!e) return !1;
      var t = e._valueTracker;
      if (!t) return !0;
      var n = t.getValue(),
        r = ``;
      return (
        e && (r = $t(e) ? (e.checked ? `true` : `false`) : e.value),
        (e = r),
        e !== n && (t.setValue(e), !0)
      );
    }
    var rn = /[\n"\\]/g;
    function an(e) {
      return e.replace(rn, function (e) {
        return `\\` + e.charCodeAt(0).toString(16) + ` `;
      });
    }
    function on(e, t, n, r, i, a, o, s) {
      ((e.name = ``),
        o != null &&
        typeof o != `function` &&
        typeof o != `symbol` &&
        typeof o != `boolean`
          ? (e.type = o)
          : e.removeAttribute(`type`),
        t == null
          ? (o !== `submit` && o !== `reset`) || e.removeAttribute(`value`)
          : o === `number`
            ? ((t === 0 && e.value === ``) || e.value != t) &&
              (e.value = `` + Qt(t))
            : e.value !== `` + Qt(t) && (e.value = `` + Qt(t)),
        t == null
          ? n == null
            ? r != null && e.removeAttribute(`value`)
            : cn(e, Qt(n))
          : o === `number` && e.value == t
            ? cn(e, Qt(e.value))
            : cn(e, Qt(t)),
        i == null && a != null && (e.defaultChecked = !!a),
        i != null &&
          (e.checked = i && typeof i != `function` && typeof i != `symbol`),
        s != null &&
        typeof s != `function` &&
        typeof s != `symbol` &&
        typeof s != `boolean`
          ? (e.name = `` + Qt(s))
          : e.removeAttribute(`name`));
    }
    function sn(e, t, n, r, i, a, o, s) {
      if (
        (a != null &&
          typeof a != `function` &&
          typeof a != `symbol` &&
          typeof a != `boolean` &&
          (e.type = a),
        t != null || n != null)
      ) {
        if (!((a !== `submit` && a !== `reset`) || t != null)) {
          tn(e);
          return;
        }
        ((n = n == null ? `` : `` + Qt(n)),
          (t = t == null ? n : `` + Qt(t)),
          s || t === e.value || (e.value = t),
          (e.defaultValue = t));
      }
      ((r = r ?? i),
        (r = typeof r != `function` && typeof r != `symbol` && !!r),
        (e.checked = s ? e.checked : !!r),
        (e.defaultChecked = !!r),
        o != null &&
          typeof o != `function` &&
          typeof o != `symbol` &&
          typeof o != `boolean` &&
          (e.name = o),
        tn(e));
    }
    function cn(e, t) {
      e.defaultValue !== `` + t && (e.defaultValue = `` + t);
    }
    function R(e, t, n, r) {
      if (((e = e.options), t)) {
        t = {};
        for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
        for (n = 0; n < e.length; n++)
          ((i = t.hasOwnProperty(`$` + e[n].value)),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0));
      } else {
        for (n = `` + Qt(n), t = null, i = 0; i < e.length; i++) {
          if (e[i].value === n) {
            ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
            return;
          }
          t !== null || e[i].disabled || (t = e[i]);
        }
        t !== null && (t.selected = !0);
      }
    }
    function z(e, t, n) {
      t != null && ((t = `` + Qt(t)), t !== e.value && (e.value = t), n == null)
        ? e.defaultValue !== t && (e.defaultValue = t)
        : (e.defaultValue = n == null ? `` : `` + Qt(n));
    }
    function ln(e, t, n, r) {
      if (t == null) {
        if (r != null) {
          if (n != null) throw Error(s(92));
          if (_e(r)) {
            if (1 < r.length) throw Error(s(93));
            r = r[0];
          }
          n = r;
        }
        (n ?? (n = ``), (t = n));
      }
      ((n = Qt(t)),
        (e.defaultValue = n),
        (r = e.textContent),
        r === n && r !== `` && r !== null && (e.value = r),
        tn(e));
    }
    function un(e, t) {
      if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
          n.nodeValue = t;
          return;
        }
      }
      e.textContent = t;
    }
    var dn = new Set(
      `animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(
        ` `,
      ),
    );
    function fn(e, t, n) {
      var r = t.indexOf(`--`) === 0;
      n == null || typeof n == `boolean` || n === ``
        ? r
          ? e.setProperty(t, ``)
          : t === `float`
            ? (e.cssFloat = ``)
            : (e[t] = ``)
        : r
          ? e.setProperty(t, n)
          : typeof n != `number` || n === 0 || dn.has(t)
            ? t === `float`
              ? (e.cssFloat = n)
              : (e[t] = (`` + n).trim())
            : (e[t] = n + `px`);
    }
    function pn(e, t, n) {
      if (t != null && typeof t != `object`) throw Error(s(62));
      if (((e = e.style), n != null)) {
        for (var r in n)
          !n.hasOwnProperty(r) ||
            (t != null && t.hasOwnProperty(r)) ||
            (r.indexOf(`--`) === 0
              ? e.setProperty(r, ``)
              : r === `float`
                ? (e.cssFloat = ``)
                : (e[r] = ``),
            (L = !0));
        for (var i in t)
          ((r = t[i]),
            t.hasOwnProperty(i) && n[i] !== r && (fn(e, i, r), (L = !0)));
      } else for (var a in t) t.hasOwnProperty(a) && fn(e, a, t[a]);
    }
    function mn(e) {
      if (e.indexOf(`-`) === -1) return !1;
      switch (e) {
        case `annotation-xml`:
        case `color-profile`:
        case `font-face`:
        case `font-face-src`:
        case `font-face-uri`:
        case `font-face-format`:
        case `font-face-name`:
        case `missing-glyph`:
          return !1;
        default:
          return !0;
      }
    }
    var hn = new Map([
        [`acceptCharset`, `accept-charset`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
        [`crossOrigin`, `crossorigin`],
        [`accentHeight`, `accent-height`],
        [`alignmentBaseline`, `alignment-baseline`],
        [`arabicForm`, `arabic-form`],
        [`baselineShift`, `baseline-shift`],
        [`capHeight`, `cap-height`],
        [`clipPath`, `clip-path`],
        [`clipRule`, `clip-rule`],
        [`colorInterpolation`, `color-interpolation`],
        [`colorInterpolationFilters`, `color-interpolation-filters`],
        [`colorProfile`, `color-profile`],
        [`colorRendering`, `color-rendering`],
        [`dominantBaseline`, `dominant-baseline`],
        [`enableBackground`, `enable-background`],
        [`fillOpacity`, `fill-opacity`],
        [`fillRule`, `fill-rule`],
        [`floodColor`, `flood-color`],
        [`floodOpacity`, `flood-opacity`],
        [`fontFamily`, `font-family`],
        [`fontSize`, `font-size`],
        [`fontSizeAdjust`, `font-size-adjust`],
        [`fontStretch`, `font-stretch`],
        [`fontStyle`, `font-style`],
        [`fontVariant`, `font-variant`],
        [`fontWeight`, `font-weight`],
        [`glyphName`, `glyph-name`],
        [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
        [`glyphOrientationVertical`, `glyph-orientation-vertical`],
        [`horizAdvX`, `horiz-adv-x`],
        [`horizOriginX`, `horiz-origin-x`],
        [`imageRendering`, `image-rendering`],
        [`letterSpacing`, `letter-spacing`],
        [`lightingColor`, `lighting-color`],
        [`markerEnd`, `marker-end`],
        [`markerMid`, `marker-mid`],
        [`markerStart`, `marker-start`],
        [`maskType`, `mask-type`],
        [`overlinePosition`, `overline-position`],
        [`overlineThickness`, `overline-thickness`],
        [`paintOrder`, `paint-order`],
        [`panose-1`, `panose-1`],
        [`pointerEvents`, `pointer-events`],
        [`renderingIntent`, `rendering-intent`],
        [`shapeRendering`, `shape-rendering`],
        [`stopColor`, `stop-color`],
        [`stopOpacity`, `stop-opacity`],
        [`strikethroughPosition`, `strikethrough-position`],
        [`strikethroughThickness`, `strikethrough-thickness`],
        [`strokeDasharray`, `stroke-dasharray`],
        [`strokeDashoffset`, `stroke-dashoffset`],
        [`strokeLinecap`, `stroke-linecap`],
        [`strokeLinejoin`, `stroke-linejoin`],
        [`strokeMiterlimit`, `stroke-miterlimit`],
        [`strokeOpacity`, `stroke-opacity`],
        [`strokeWidth`, `stroke-width`],
        [`textAnchor`, `text-anchor`],
        [`textDecoration`, `text-decoration`],
        [`textRendering`, `text-rendering`],
        [`transformOrigin`, `transform-origin`],
        [`underlinePosition`, `underline-position`],
        [`underlineThickness`, `underline-thickness`],
        [`unicodeBidi`, `unicode-bidi`],
        [`unicodeRange`, `unicode-range`],
        [`unitsPerEm`, `units-per-em`],
        [`vAlphabetic`, `v-alphabetic`],
        [`vHanging`, `v-hanging`],
        [`vIdeographic`, `v-ideographic`],
        [`vMathematical`, `v-mathematical`],
        [`vectorEffect`, `vector-effect`],
        [`vertAdvY`, `vert-adv-y`],
        [`vertOriginX`, `vert-origin-x`],
        [`vertOriginY`, `vert-origin-y`],
        [`wordSpacing`, `word-spacing`],
        [`writingMode`, `writing-mode`],
        [`xmlnsXlink`, `xmlns:xlink`],
        [`xHeight`, `x-height`],
      ]),
      gn =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function _n(e) {
      return gn.test(`` + e)
        ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`
        : e;
    }
    function vn() {}
    var yn = null;
    function bn(e) {
      return (
        (e = e.target || e.srcElement || window),
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
      );
    }
    var xn = null,
      Sn = null;
    function Cn(e) {
      var t = Ft(e);
      if (t && (e = t.stateNode)) {
        var n = e[Tt] || null;
        switch (((e = t.stateNode), t.type)) {
          case `input`:
            if (
              (on(
                e,
                n.value,
                n.defaultValue,
                n.defaultValue,
                n.checked,
                n.defaultChecked,
                n.type,
                n.name,
              ),
              (t = n.name),
              n.type === `radio` && t != null)
            ) {
              for (n = e; n.parentNode;) n = n.parentNode;
              for (
                n = n.querySelectorAll(
                  `input[name="` + an(`` + t) + `"][type="radio"]`,
                ),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var i = r[Tt] || null;
                  if (!i) throw Error(s(90));
                  on(
                    r,
                    i.value,
                    i.defaultValue,
                    i.defaultValue,
                    i.checked,
                    i.defaultChecked,
                    i.type,
                    i.name,
                  );
                }
              }
              for (t = 0; t < n.length; t++)
                ((r = n[t]), r.form === e.form && nn(r));
            }
            break;
          case `textarea`:
            z(e, n.value, n.defaultValue);
            break;
          case `select`:
            ((t = n.value), t != null && R(e, !!n.multiple, t, !1));
        }
      }
    }
    var wn = !1;
    function Tn(e, t, n) {
      if (wn) return e(t, n);
      wn = !0;
      try {
        return e(t);
      } finally {
        if (
          ((wn = !1),
          (xn !== null || Sn !== null) &&
            (zd(), xn && ((t = xn), (e = Sn), (Sn = xn = null), Cn(t), e)))
        )
          for (t = 0; t < e.length; t++) Cn(e[t]);
      }
    }
    function En(e, t) {
      var n = e.stateNode;
      if (n === null) return null;
      var r = n[Tt] || null;
      if (r === null) return null;
      switch (((n = r[t]), t)) {
        case `onClick`:
        case `onClickCapture`:
        case `onDoubleClick`:
        case `onDoubleClickCapture`:
        case `onMouseDown`:
        case `onMouseDownCapture`:
        case `onMouseMove`:
        case `onMouseMoveCapture`:
        case `onMouseUp`:
        case `onMouseUpCapture`:
        case `onMouseEnter`:
          ((r = !r.disabled) ||
            ((e = e.type),
            (r =
              e !== `button` &&
              e !== `input` &&
              e !== `select` &&
              e !== `textarea`)),
            (e = !r));
          break;
        default:
          e = !1;
      }
      if (e) return null;
      if (n && typeof n != `function`) throw Error(s(231, t, typeof n));
      return n;
    }
    var Dn =
        typeof window < `u` &&
        window.document !== void 0 &&
        window.document.createElement !== void 0,
      On = !1;
    if (Dn)
      try {
        var kn = {};
        (Object.defineProperty(kn, "passive", {
          get: function () {
            On = !0;
          },
        }),
          window.addEventListener(`test`, kn, kn),
          window.removeEventListener(`test`, kn, kn));
      } catch {
        On = !1;
      }
    var An = null,
      jn = null,
      Mn = null;
    function Nn() {
      if (Mn) return Mn;
      var e,
        t = jn,
        n = t.length,
        r,
        i = `value` in An ? An.value : An.textContent,
        a = i.length;
      for (e = 0; e < n && t[e] === i[e]; e++);
      var o = n - e;
      for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
      return (Mn = i.slice(e, 1 < r ? 1 - r : void 0));
    }
    function Pn(e) {
      var t = e.keyCode;
      return (
        `charCode` in e
          ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
          : (e = t),
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
      );
    }
    function Fn() {
      return !0;
    }
    function In() {
      return !1;
    }
    function Ln(e) {
      function t(t, n, r, i, a) {
        for (var o in ((this._reactName = t),
        (this._targetInst = r),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = a),
        (this.currentTarget = null),
        e))
          e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented == null
              ? !1 === i.returnValue
              : i.defaultPrevented
          )
            ? Fn
            : In),
          (this.isPropagationStopped = In),
          this
        );
      }
      return (
        T(t.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var e = this.nativeEvent;
            e &&
              (e.preventDefault
                ? e.preventDefault()
                : typeof e.returnValue != `unknown` && (e.returnValue = !1),
              (this.isDefaultPrevented = Fn));
          },
          stopPropagation: function () {
            var e = this.nativeEvent;
            e &&
              (e.stopPropagation
                ? e.stopPropagation()
                : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
              (this.isPropagationStopped = Fn));
          },
          persist: function () {},
          isPersistent: Fn,
        }),
        t
      );
    }
    var Rn = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (e) {
          return e.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      zn = Ln(Rn),
      Bn = T({}, Rn, { view: 0, detail: 0 }),
      Vn = Ln(Bn),
      Hn,
      Un,
      Wn,
      Gn = T({}, Bn, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: nr,
        button: 0,
        buttons: 0,
        relatedTarget: function (e) {
          return e.relatedTarget === void 0
            ? e.fromElement === e.srcElement
              ? e.toElement
              : e.fromElement
            : e.relatedTarget;
        },
        movementX: function (e) {
          return `movementX` in e
            ? e.movementX
            : (e !== Wn &&
                (Wn && e.type === `mousemove`
                  ? ((Hn = e.screenX - Wn.screenX),
                    (Un = e.screenY - Wn.screenY))
                  : (Un = Hn = 0),
                (Wn = e)),
              Hn);
        },
        movementY: function (e) {
          return `movementY` in e ? e.movementY : Un;
        },
      }),
      Kn = Ln(Gn),
      qn = Ln(T({}, Gn, { dataTransfer: 0 })),
      Jn = Ln(T({}, Bn, { relatedTarget: 0 })),
      Yn = Ln(
        T({}, Rn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      ),
      Xn = Ln(
        T({}, Rn, {
          clipboardData: function (e) {
            return `clipboardData` in e
              ? e.clipboardData
              : window.clipboardData;
          },
        }),
      ),
      Zn = Ln(T({}, Rn, { data: 0 })),
      Qn = {
        Esc: `Escape`,
        Spacebar: ` `,
        Left: `ArrowLeft`,
        Up: `ArrowUp`,
        Right: `ArrowRight`,
        Down: `ArrowDown`,
        Del: `Delete`,
        Win: `OS`,
        Menu: `ContextMenu`,
        Apps: `ContextMenu`,
        Scroll: `ScrollLock`,
        MozPrintableKey: `Unidentified`,
      },
      $n = {
        8: `Backspace`,
        9: `Tab`,
        12: `Clear`,
        13: `Enter`,
        16: `Shift`,
        17: `Control`,
        18: `Alt`,
        19: `Pause`,
        20: `CapsLock`,
        27: `Escape`,
        32: ` `,
        33: `PageUp`,
        34: `PageDown`,
        35: `End`,
        36: `Home`,
        37: `ArrowLeft`,
        38: `ArrowUp`,
        39: `ArrowRight`,
        40: `ArrowDown`,
        45: `Insert`,
        46: `Delete`,
        112: `F1`,
        113: `F2`,
        114: `F3`,
        115: `F4`,
        116: `F5`,
        117: `F6`,
        118: `F7`,
        119: `F8`,
        120: `F9`,
        121: `F10`,
        122: `F11`,
        123: `F12`,
        144: `NumLock`,
        145: `ScrollLock`,
        224: `Meta`,
      },
      er = {
        Alt: `altKey`,
        Control: `ctrlKey`,
        Meta: `metaKey`,
        Shift: `shiftKey`,
      };
    function tr(e) {
      var t = this.nativeEvent;
      return t.getModifierState
        ? t.getModifierState(e)
        : (e = er[e])
          ? !!t[e]
          : !1;
    }
    function nr() {
      return tr;
    }
    var rr = Ln(
        T({}, Bn, {
          key: function (e) {
            if (e.key) {
              var t = Qn[e.key] || e.key;
              if (t !== `Unidentified`) return t;
            }
            return e.type === `keypress`
              ? ((e = Pn(e)), e === 13 ? `Enter` : String.fromCharCode(e))
              : e.type === `keydown` || e.type === `keyup`
                ? $n[e.keyCode] || `Unidentified`
                : ``;
          },
          code: 0,
          location: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          repeat: 0,
          locale: 0,
          getModifierState: nr,
          charCode: function (e) {
            return e.type === `keypress` ? Pn(e) : 0;
          },
          keyCode: function (e) {
            return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
          },
          which: function (e) {
            return e.type === `keypress`
              ? Pn(e)
              : e.type === `keydown` || e.type === `keyup`
                ? e.keyCode
                : 0;
          },
        }),
      ),
      ir = Ln(
        T({}, Gn, {
          pointerId: 0,
          width: 0,
          height: 0,
          pressure: 0,
          tangentialPressure: 0,
          tiltX: 0,
          tiltY: 0,
          twist: 0,
          pointerType: 0,
          isPrimary: 0,
        }),
      ),
      ar = Ln(T({}, Rn, { submitter: 0 })),
      or = Ln(
        T({}, Bn, {
          touches: 0,
          targetTouches: 0,
          changedTouches: 0,
          altKey: 0,
          metaKey: 0,
          ctrlKey: 0,
          shiftKey: 0,
          getModifierState: nr,
        }),
      ),
      sr = Ln(T({}, Rn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
      cr = Ln(
        T({}, Gn, {
          deltaX: function (e) {
            return `deltaX` in e
              ? e.deltaX
              : `wheelDeltaX` in e
                ? -e.wheelDeltaX
                : 0;
          },
          deltaY: function (e) {
            return `deltaY` in e
              ? e.deltaY
              : `wheelDeltaY` in e
                ? -e.wheelDeltaY
                : `wheelDelta` in e
                  ? -e.wheelDelta
                  : 0;
          },
          deltaZ: 0,
          deltaMode: 0,
        }),
      ),
      lr = Ln(T({}, Rn, { newState: 0, oldState: 0, source: 0 })),
      ur = [9, 13, 27, 32],
      dr = Dn && `CompositionEvent` in window,
      fr = null;
    Dn && `documentMode` in document && (fr = document.documentMode);
    var pr = Dn && `TextEvent` in window && !fr,
      mr = Dn && (!dr || (fr && 8 < fr && 11 >= fr)),
      hr = ` `,
      gr = !1;
    function _r(e, t) {
      switch (e) {
        case `keyup`:
          return ur.indexOf(t.keyCode) !== -1;
        case `keydown`:
          return t.keyCode !== 229;
        case `keypress`:
        case `mousedown`:
        case `focusout`:
          return !0;
        default:
          return !1;
      }
    }
    function vr(e) {
      return (
        (e = e.detail),
        typeof e == `object` && `data` in e ? e.data : null
      );
    }
    var yr = !1;
    function br(e, t) {
      switch (e) {
        case `compositionend`:
          return vr(t);
        case `keypress`:
          return t.which === 32 ? ((gr = !0), hr) : null;
        case `textInput`:
          return ((e = t.data), e === hr && gr ? null : e);
        default:
          return null;
      }
    }
    function xr(e, t) {
      if (yr)
        return e === `compositionend` || (!dr && _r(e, t))
          ? ((e = Nn()), (Mn = jn = An = null), (yr = !1), e)
          : null;
      switch (e) {
        case `paste`:
          return null;
        case `keypress`:
          if (
            !(t.ctrlKey || t.altKey || t.metaKey) ||
            (t.ctrlKey && t.altKey)
          ) {
            if (t.char && 1 < t.char.length) return t.char;
            if (t.which) return String.fromCharCode(t.which);
          }
          return null;
        case `compositionend`:
          return mr && t.locale !== `ko` ? null : t.data;
        default:
          return null;
      }
    }
    var Sr = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function Cr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return t === `input` ? !!Sr[e.type] : t === `textarea`;
    }
    function wr(e, t, n, r) {
      (xn ? (Sn ? Sn.push(r) : (Sn = [r])) : (xn = r),
        (t = Jf(t, `onChange`)),
        0 < t.length &&
          ((n = new zn(`onChange`, `change`, null, n, r)),
          e.push({ event: n, listeners: t })));
    }
    var Tr = null,
      Er = null;
    function Dr(e) {
      Vf(e, 0);
    }
    function Or(e) {
      if (nn(It(e))) return e;
    }
    function kr(e, t) {
      if (e === `change`) return t;
    }
    var Ar = !1;
    if (Dn) {
      var jr;
      if (Dn) {
        var Mr = `oninput` in document;
        if (!Mr) {
          var Nr = document.createElement(`div`);
          (Nr.setAttribute(`oninput`, `return;`),
            (Mr = typeof Nr.oninput == `function`));
        }
        jr = Mr;
      } else jr = !1;
      Ar = jr && (!document.documentMode || 9 < document.documentMode);
    }
    function Pr() {
      Tr && (Tr.detachEvent(`onpropertychange`, Fr), (Er = Tr = null));
    }
    function Fr(e) {
      if (e.propertyName === `value` && Or(Er)) {
        var t = [];
        (wr(t, Er, e, bn(e)), Tn(Dr, t));
      }
    }
    function Ir(e, t, n) {
      e === `focusin`
        ? (Pr(), (Tr = t), (Er = n), Tr.attachEvent(`onpropertychange`, Fr))
        : e === `focusout` && Pr();
    }
    function Lr(e) {
      if (e === `selectionchange` || e === `keyup` || e === `keydown`)
        return Or(Er);
    }
    function Rr(e, t) {
      if (e === `click`) return Or(t);
    }
    function zr(e, t) {
      if (e === `input` || e === `change`) return Or(t);
    }
    function Br(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var Vr = typeof Object.is == `function` ? Object.is : Br;
    function Hr(e, t) {
      if (Vr(e, t)) return !0;
      if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
      var n = Object.keys(e),
        r = Object.keys(t);
      if (n.length !== r.length) return !1;
      for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Le.call(t, i) || !Vr(e[i], t[i])) return !1;
      }
      return !0;
    }
    function Ur(e) {
      if (
        ((e = e || (typeof document < `u` ? document : void 0)), e === void 0)
      )
        return null;
      try {
        return e.activeElement || e.body;
      } catch {
        return e.body;
      }
    }
    function Wr(e) {
      for (; e && e.firstChild;) e = e.firstChild;
      return e;
    }
    function Gr(e, t) {
      var n = Wr(e);
      e = 0;
      for (var r; n;) {
        if (n.nodeType === 3) {
          if (((r = e + n.textContent.length), e <= t && r >= t))
            return { node: n, offset: t - e };
          e = r;
        }
        e: {
          for (; n;) {
            if (n.nextSibling) {
              n = n.nextSibling;
              break e;
            }
            n = n.parentNode;
          }
          n = void 0;
        }
        n = Wr(n);
      }
    }
    function Kr(e, t) {
      return e && t
        ? e === t
          ? !0
          : e && e.nodeType === 3
            ? !1
            : t && t.nodeType === 3
              ? Kr(e, t.parentNode)
              : `contains` in e
                ? e.contains(t)
                : e.compareDocumentPosition
                  ? !!(e.compareDocumentPosition(t) & 16)
                  : !1
        : !1;
    }
    function qr(e) {
      e =
        e != null &&
        e.ownerDocument != null &&
        e.ownerDocument.defaultView != null
          ? e.ownerDocument.defaultView
          : window;
      for (var t = Ur(e.document); t instanceof e.HTMLIFrameElement;) {
        try {
          var n = typeof t.contentWindow.location.href == `string`;
        } catch {
          n = !1;
        }
        if (n) e = t.contentWindow;
        else break;
        t = Ur(e.document);
      }
      return t;
    }
    function Jr(e) {
      var t = e && e.nodeName && e.nodeName.toLowerCase();
      return (
        t &&
        ((t === `input` &&
          (e.type === `text` ||
            e.type === `search` ||
            e.type === `tel` ||
            e.type === `url` ||
            e.type === `password`)) ||
          t === `textarea` ||
          e.contentEditable === `true`)
      );
    }
    var Yr = Dn && `documentMode` in document && 11 >= document.documentMode,
      Xr = null,
      Zr = null,
      Qr = null,
      $r = !1;
    function ei(e, t, n) {
      var r =
        n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
      $r ||
        Xr == null ||
        Xr !== Ur(r) ||
        ((r = Xr),
        `selectionStart` in r && Jr(r)
          ? (r = { start: r.selectionStart, end: r.selectionEnd })
          : ((r = (
              (r.ownerDocument && r.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (r = {
              anchorNode: r.anchorNode,
              anchorOffset: r.anchorOffset,
              focusNode: r.focusNode,
              focusOffset: r.focusOffset,
            })),
        (Qr && Hr(Qr, r)) ||
          ((Qr = r),
          (r = Jf(Zr, `onSelect`)),
          0 < r.length &&
            ((t = new zn(`onSelect`, `select`, null, t, n)),
            e.push({ event: t, listeners: r }),
            (t.target = Xr))));
    }
    function ti(e, t) {
      var n = {};
      return (
        (n[e.toLowerCase()] = t.toLowerCase()),
        (n[`Webkit` + e] = `webkit` + t),
        (n[`Moz` + e] = `moz` + t),
        n
      );
    }
    var ni = {
        animationend: ti(`Animation`, `AnimationEnd`),
        animationiteration: ti(`Animation`, `AnimationIteration`),
        animationstart: ti(`Animation`, `AnimationStart`),
        transitionrun: ti(`Transition`, `TransitionRun`),
        transitionstart: ti(`Transition`, `TransitionStart`),
        transitioncancel: ti(`Transition`, `TransitionCancel`),
        transitionend: ti(`Transition`, `TransitionEnd`),
      },
      ri = {},
      ii = {};
    Dn &&
      ((ii = document.createElement(`div`).style),
      `AnimationEvent` in window ||
        (delete ni.animationend.animation,
        delete ni.animationiteration.animation,
        delete ni.animationstart.animation),
      `TransitionEvent` in window || delete ni.transitionend.transition);
    function ai(e) {
      if (ri[e]) return ri[e];
      if (!ni[e]) return e;
      var t = ni[e],
        n;
      for (n in t) if (t.hasOwnProperty(n) && n in ii) return (ri[e] = t[n]);
      return e;
    }
    var oi = ai(`animationend`),
      si = ai(`animationiteration`),
      ci = ai(`animationstart`),
      li = ai(`transitionrun`),
      ui = ai(`transitionstart`),
      di = ai(`transitioncancel`),
      fi = ai(`transitionend`),
      pi = new Map(),
      mi =
        `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
          ` `,
        );
    mi.push(`scrollEnd`);
    function hi(e, t) {
      (pi.set(e, t), Ht(t, [e]));
    }
    var gi = 0;
    function _i(e, t) {
      if (e.name != null && e.name !== `auto`) return e.name;
      if (t.autoName !== null) return t.autoName;
      e = bd.identifierPrefix;
      var n = gi++;
      return ((e = `_` + e + `t_` + n.toString(32) + `_`), (t.autoName = e));
    }
    function vi(e) {
      if (e == null || typeof e == `string`) return e;
      var t = null,
        n = Od;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = e[n[r]];
          if (i != null) {
            if (i === `none`) return `none`;
            t = t == null ? i : t + (` ` + i);
          }
        }
      return t ?? e.default;
    }
    function yi(e, t) {
      return (
        (e = vi(e)),
        (t = vi(t)),
        t == null ? (e === `auto` ? null : e) : t === `auto` ? null : t
      );
    }
    var bi =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              if (
                typeof window == `object` &&
                typeof window.ErrorEvent == `function`
              ) {
                var t = new window.ErrorEvent(`error`, {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof e == `object` && e && typeof e.message == `string`
                      ? String(e.message)
                      : String(e),
                  error: e,
                });
                if (!window.dispatchEvent(t)) return;
              } else if (
                typeof process == `object` &&
                typeof process.emit == `function`
              ) {
                process.emit(`uncaughtException`, e);
                return;
              }
              console.error(e);
            },
      xi = [],
      Si = 0,
      Ci = 0;
    function wi() {
      for (var e = Si, t = (Ci = Si = 0); t < e;) {
        var n = xi[t];
        xi[t++] = null;
        var r = xi[t];
        xi[t++] = null;
        var i = xi[t];
        xi[t++] = null;
        var a = xi[t];
        if (((xi[t++] = null), r !== null && i !== null)) {
          var o = r.pending;
          (o === null ? (i.next = i) : ((i.next = o.next), (o.next = i)),
            (r.pending = i));
        }
        a !== 0 && Oi(n, i, a);
      }
    }
    function Ti(e, t, n, r) {
      ((xi[Si++] = e),
        (xi[Si++] = t),
        (xi[Si++] = n),
        (xi[Si++] = r),
        (Ci |= r),
        (e.lanes |= r),
        (e = e.alternate),
        e !== null && (e.lanes |= r));
    }
    function Ei(e, t, n, r) {
      return (Ti(e, t, n, r), ki(e));
    }
    function Di(e, t) {
      return (Ti(e, null, null, t), ki(e));
    }
    function Oi(e, t, n) {
      e.lanes |= n;
      var r = e.alternate;
      r !== null && (r.lanes |= n);
      for (var i = !1, a = e.return; a !== null;)
        ((a.childLanes |= n),
          (r = a.alternate),
          r !== null && (r.childLanes |= n),
          a.tag === 22 &&
            ((e = a.stateNode), e === null || e._visibility & 1 || (i = !0)),
          (e = a),
          (a = a.return));
      return e.tag === 3
        ? ((a = e.stateNode),
          i &&
            t !== null &&
            ((i = 31 - et(n)),
            (e = a.hiddenUpdates),
            (r = e[i]),
            r === null ? (e[i] = [t]) : r.push(t),
            (t.lane = n | 536870912)),
          a)
        : null;
    }
    function ki(e) {
      if (50 < kd) throw ((kd = 0), (Ad = null), Error(s(185)));
      for (var t = e.return; t !== null;) ((e = t), (t = e.return));
      return e.tag === 3 ? e.stateNode : null;
    }
    var Ai = {};
    function ji(e, t, n, r) {
      ((this.tag = e),
        (this.key = n),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = t),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = r),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Mi(e, t, n, r) {
      return new ji(e, t, n, r);
    }
    function Ni(e) {
      return ((e = e.prototype), !(!e || !e.isReactComponent));
    }
    function Pi(e, t) {
      var n = e.alternate;
      return (
        n === null
          ? ((n = Mi(e.tag, t, e.key, e.mode)),
            (n.elementType = e.elementType),
            (n.type = e.type),
            (n.stateNode = e.stateNode),
            (n.alternate = e),
            (e.alternate = n))
          : ((n.pendingProps = t),
            (n.type = e.type),
            (n.flags = 0),
            (n.subtreeFlags = 0),
            (n.deletions = null)),
        (n.flags = e.flags & 0x47f00000),
        (n.childLanes = e.childLanes),
        (n.lanes = e.lanes),
        (n.child = e.child),
        (n.memoizedProps = e.memoizedProps),
        (n.memoizedState = e.memoizedState),
        (n.updateQueue = e.updateQueue),
        (t = e.dependencies),
        (n.dependencies =
          t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
        (n.sibling = e.sibling),
        (n.index = e.index),
        (n.ref = e.ref),
        (n.refCleanup = e.refCleanup),
        n
      );
    }
    function Fi(e, t) {
      e.flags &= 0x47f00002;
      var n = e.alternate;
      return (
        n === null
          ? ((e.childLanes = 0),
            (e.lanes = t),
            (e.child = null),
            (e.subtreeFlags = 0),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.updateQueue = null),
            (e.dependencies = null),
            (e.stateNode = null))
          : ((e.childLanes = n.childLanes),
            (e.lanes = n.lanes),
            (e.child = n.child),
            (e.subtreeFlags = 0),
            (e.deletions = null),
            (e.memoizedProps = n.memoizedProps),
            (e.memoizedState = n.memoizedState),
            (e.updateQueue = n.updateQueue),
            (e.type = n.type),
            (t = n.dependencies),
            (e.dependencies =
              t === null
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext })),
        e
      );
    }
    function Ii(e, t, n, r, i, a) {
      var o = 0;
      if (((r = e), typeof r == `function`)) Ni(r) && (o = 1);
      else if (typeof r == `string`)
        o = qm(e, n, Ce.current)
          ? 26
          : e === `html` || e === `head` || e === `body`
            ? 27
            : 5;
      else
        e: switch (r) {
          case fe:
            return (
              (e = Mi(31, n, t, i)),
              (e.elementType = fe),
              (e.lanes = a),
              e
            );
          case ae:
            return Li(n.children, i, a, t);
          case oe:
            ((o = 8), (i |= 24));
            break;
          case se:
            return (
              (e = Mi(12, n, t, i | 2)),
              (e.elementType = se),
              (e.lanes = a),
              e
            );
          case de:
            return (
              (e = Mi(13, n, t, i)),
              (e.elementType = de),
              (e.lanes = a),
              e
            );
          case E:
            return (
              (e = Mi(19, n, t, i)),
              (e.elementType = E),
              (e.lanes = a),
              e
            );
          case k:
          case pe:
            return (
              (e = i | 32),
              (e = Mi(30, n, t, e)),
              (e.elementType = pe),
              (e.lanes = a),
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              e
            );
          default:
            if (typeof r == `object` && r)
              switch (r.$$typeof) {
                case le:
                  o = 10;
                  break e;
                case ce:
                  o = 9;
                  break e;
                case ue:
                  o = 11;
                  break e;
                case D:
                  o = 14;
                  break e;
                case O:
                  ((o = 16), (r = null));
                  break e;
              }
            ((o = 29),
              (n = Error(s(130, e === null ? `null` : typeof e, ``))),
              (r = null));
        }
      return (
        (t = Mi(o, n, t, i)),
        (t.elementType = e),
        (t.type = r),
        (t.lanes = a),
        t
      );
    }
    function Li(e, t, n, r) {
      return ((e = Mi(7, e, r, t)), (e.lanes = n), e);
    }
    function Ri(e, t, n) {
      return ((e = Mi(6, e, null, t)), (e.lanes = n), e);
    }
    function zi(e) {
      var t = Mi(18, null, null, 0);
      return ((t.stateNode = e), t);
    }
    function Bi(e, t, n) {
      return (
        (t = Mi(4, e.children === null ? [] : e.children, e.key, t)),
        (t.lanes = n),
        (t.stateNode = {
          containerInfo: e.containerInfo,
          pendingChildren: null,
          implementation: e.implementation,
        }),
        t
      );
    }
    var Vi = new WeakMap();
    function Hi(e, t) {
      if (typeof e == `object` && e) {
        var n = Vi.get(e);
        return n === void 0
          ? ((t = { value: e, source: t, stack: Ie(t) }), Vi.set(e, t), t)
          : n;
      }
      return { value: e, source: t, stack: Ie(t) };
    }
    var B = [],
      V = 0,
      Ui = null,
      Wi = 0,
      Gi = [],
      Ki = 0,
      qi = null,
      Ji = 1,
      Yi = ``;
    function Xi(e, t) {
      ((B[V++] = Wi), (B[V++] = Ui), (Ui = e), (Wi = t));
    }
    function Zi(e, t, n) {
      ((Gi[Ki++] = Ji), (Gi[Ki++] = Yi), (Gi[Ki++] = qi), (qi = e));
      var r = Ji;
      e = Yi;
      var i = 32 - et(r) - 1;
      ((r &= ~(1 << i)), (n += 1));
      var a = 32 - et(t) + i;
      if (30 < a) {
        var o = i - (i % 5);
        ((a = (r & ((1 << o) - 1)).toString(32)),
          (r >>= o),
          (i -= o),
          (Ji = (1 << (32 - et(t) + i)) | (n << i) | r),
          (Yi = a + e));
      } else ((Ji = (1 << a) | (n << i) | r), (Yi = e));
    }
    function Qi(e) {
      e.return !== null && (Xi(e, 1), Zi(e, 1, 0));
    }
    function $i(e) {
      for (; e === Ui;)
        ((Ui = B[--V]), (B[V] = null), (Wi = B[--V]), (B[V] = null));
      for (; e === qi;)
        ((qi = Gi[--Ki]),
          (Gi[Ki] = null),
          (Yi = Gi[--Ki]),
          (Gi[Ki] = null),
          (Ji = Gi[--Ki]),
          (Gi[Ki] = null));
    }
    function ea(e, t) {
      ((Gi[Ki++] = Ji),
        (Gi[Ki++] = Yi),
        (Gi[Ki++] = qi),
        (Ji = t.id),
        (Yi = t.overflow),
        (qi = e));
    }
    var ta = null,
      na = null,
      H = !1,
      ra = null,
      ia = !1,
      aa = Error(s(519));
    function U(e) {
      throw (
        da(
          Hi(
            Error(
              s(
                418,
                1 < arguments.length && arguments[1] !== void 0 && arguments[1]
                  ? `text`
                  : `HTML`,
                ``,
              ),
            ),
            e,
          ),
        ),
        aa
      );
    }
    function oa(e) {
      var t = e.stateNode,
        n = e.type,
        r = e.memoizedProps;
      switch (((t[wt] = e), (t[Tt] = r), n)) {
        case `dialog`:
          (Q(`cancel`, t), Q(`close`, t));
          break;
        case `iframe`:
        case `object`:
        case `embed`:
          Q(`load`, t);
          break;
        case `video`:
        case `audio`:
          for (n = 0; n < zf.length; n++) Q(zf[n], t);
          break;
        case `source`:
          Q(`error`, t);
          break;
        case `img`:
        case `image`:
        case `link`:
          (Q(`error`, t), Q(`load`, t));
          break;
        case `details`:
          Q(`toggle`, t);
          break;
        case `input`:
          (Q(`invalid`, t),
            sn(
              t,
              r.value,
              r.defaultValue,
              r.checked,
              r.defaultChecked,
              r.type,
              r.name,
              !0,
            ));
          break;
        case `select`:
          Q(`invalid`, t);
          break;
        case `textarea`:
          (Q(`invalid`, t), ln(t, r.value, r.defaultValue, r.children));
      }
      ((n = r.children),
        (typeof n != `string` &&
          typeof n != `number` &&
          typeof n != `bigint`) ||
        t.textContent === `` + n ||
        !0 === r.suppressHydrationWarning ||
        ep(t.textContent, n)
          ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)),
            r.onScroll != null && Q(`scroll`, t),
            r.onScrollEnd != null && Q(`scrollend`, t),
            r.onClick != null && (t.onclick = vn),
            (t = !0))
          : (t = !1),
        t || U(e, !0));
    }
    function sa(e) {
      for (ta = e.return; ta;)
        switch (ta.tag) {
          case 5:
          case 31:
          case 13:
            ia = !1;
            return;
          case 27:
          case 3:
            ia = !0;
            return;
          default:
            ta = ta.return;
        }
    }
    function ca(e) {
      if (e !== ta) return !1;
      if (!H) return (sa(e), (H = !0), !1);
      var t = e.tag,
        n;
      if (
        ((n = t !== 3 && t !== 27) &&
          ((n = t === 5) &&
            ((n = e.type),
            (n =
              n === `form` || n === `button` || pp(e.type, e.memoizedProps))),
          (n = !n)),
        n && na && U(e),
        sa(e),
        t === 13)
      ) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(s(317));
        na = dm(e);
      } else if (t === 31) {
        if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e))
          throw Error(s(317));
        na = dm(e);
      } else
        t === 27
          ? ((t = na),
            Sp(e.type) ? ((e = um), (um = null), (na = e)) : (na = t))
          : (na = ta ? lm(e.stateNode.nextSibling) : null);
      return !0;
    }
    function la() {
      ((na = ta = null), (H = !1));
    }
    function ua() {
      var e = ra;
      return (
        e !== null &&
          (fd === null ? (fd = e) : fd.push.apply(fd, e), (ra = null)),
        e
      );
    }
    function da(e) {
      ra === null ? (ra = [e]) : ra.push(e);
    }
    var fa = xe(null),
      pa = null,
      ma = null;
    function ha(e, t, n) {
      (F(fa, t._currentValue), (t._currentValue = n));
    }
    function ga(e) {
      ((e._currentValue = fa.current), Se(fa));
    }
    function _a(e, t, n) {
      for (; e !== null;) {
        var r = e.alternate;
        if (
          ((e.childLanes & t) === t
            ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
            : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
          e === n)
        )
          break;
        e = e.return;
      }
    }
    function va(e, t, n, r) {
      var i = e.child;
      for (i !== null && (i.return = e); i !== null;) {
        var a = i.dependencies;
        if (a !== null) {
          var o = i.child;
          a = a.firstContext;
          e: for (; a !== null;) {
            var c = a;
            a = i;
            for (var l = 0; l < t.length; l++)
              if (c.context === t[l]) {
                ((a.lanes |= n),
                  (c = a.alternate),
                  c !== null && (c.lanes |= n),
                  _a(a.return, n, e),
                  r || (o = null));
                break e;
              }
            a = c.next;
          }
        } else if (i.tag === 18) {
          if (((o = i.return), o === null)) throw Error(s(341));
          ((o.lanes |= n),
            (a = o.alternate),
            a !== null && (a.lanes |= n),
            _a(o, n, e),
            (o = null));
        } else
          i.tag === 13 &&
          i.memoizedState !== null &&
          i.memoizedState.dehydrated === null
            ? ((i.lanes |= n),
              (o = i.alternate),
              o !== null && (o.lanes |= n),
              _a(i.return, n, e),
              (o = i.child),
              (o = o === null ? null : o.sibling))
            : (o = i.child);
        if (o !== null) o.return = i;
        else
          for (o = i; o !== null;) {
            if (o === e) {
              o = null;
              break;
            }
            if (((i = o.sibling), i !== null)) {
              ((i.return = o.return), (o = i));
              break;
            }
            o = o.return;
          }
        i = o;
      }
    }
    function ya(e, t, n, r) {
      e = null;
      for (var i = t, a = !1; i !== null;) {
        if (!a) {
          if (i.flags & 524288) a = !0;
          else if (i.flags & 262144) break;
        }
        if (i.tag === 10) {
          var o = i.alternate;
          if (o === null) throw Error(s(387));
          if (((o = o.memoizedProps), o !== null)) {
            var c = i.type;
            Vr(i.pendingProps.value, o.value) ||
              (e === null ? (e = [c]) : e.push(c));
          }
        } else if (i === Ee.current) {
          if (((o = i.alternate), o === null)) throw Error(s(387));
          o.memoizedState.memoizedState !== i.memoizedState.memoizedState &&
            (e === null ? (e = [sh]) : e.push(sh));
        }
        i = i.return;
      }
      return (e !== null && va(t, e, n, r), (t.flags |= 262144), e !== null);
    }
    function ba(e) {
      for (e = e.firstContext; e !== null;) {
        if (!Vr(e.context._currentValue, e.memoizedValue)) return !0;
        e = e.next;
      }
      return !1;
    }
    function xa(e) {
      ((pa = e),
        (ma = null),
        (e = e.dependencies),
        e !== null && (e.firstContext = null));
    }
    function Sa(e) {
      return wa(pa, e);
    }
    function Ca(e, t) {
      return (pa === null && xa(e), wa(e, t));
    }
    function wa(e, t) {
      var n = t._currentValue;
      if (((t = { context: t, memoizedValue: n, next: null }), ma === null)) {
        if (e === null) throw Error(s(308));
        ((ma = t),
          (e.dependencies = { lanes: 0, firstContext: t }),
          (e.flags |= 524288));
      } else ma = ma.next = t;
      return n;
    }
    var Ta =
        typeof AbortController < `u`
          ? AbortController
          : function () {
              var e = [],
                t = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, n) {
                    e.push(n);
                  },
                });
              this.abort = function () {
                ((t.aborted = !0),
                  e.forEach(function (e) {
                    return e();
                  }));
              };
            },
      Ea = t.unstable_scheduleCallback,
      Da = t.unstable_NormalPriority,
      Oa = {
        $$typeof: le,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function ka() {
      return { controller: new Ta(), data: new Map(), refCount: 0 };
    }
    function Aa(e) {
      (e.refCount--,
        e.refCount === 0 &&
          Ea(Da, function () {
            e.controller.abort();
          }));
    }
    function ja(e, t) {
      if (e.pendingLanes & 4194048) {
        var n = e.transitionTypes;
        for (
          n === null && (n = e.transitionTypes = []), e = 0;
          e < t.length;
          e++
        ) {
          var r = t[e];
          n.indexOf(r) === -1 && n.push(r);
        }
      }
    }
    var Ma = null;
    function Na(e) {
      var t = e.transitionTypes;
      return ((e.transitionTypes = null), t);
    }
    var Pa = null,
      Fa = 0,
      Ia = 0,
      La = null;
    function Ra(e, t) {
      if (Pa === null) {
        var n = (Pa = []);
        ((Fa = 0),
          (Ia = Pf()),
          (La = {
            status: `pending`,
            value: void 0,
            then: function (e) {
              n.push(e);
            },
          }));
      }
      return (Fa++, t.then(za, za), t);
    }
    function za() {
      if (--Fa === 0 && ((Ma = null), Pa !== null)) {
        La !== null && (La.status = `fulfilled`);
        var e = Pa;
        ((Pa = null), (Ia = 0), (La = null));
        for (var t = 0; t < e.length; t++) (0, e[t])();
      }
    }
    function Ba(e, t) {
      var n = [],
        r = {
          status: `pending`,
          value: null,
          reason: null,
          then: function (e) {
            n.push(e);
          },
        };
      return (
        e.then(
          function () {
            ((r.status = `fulfilled`), (r.value = t));
            for (var e = 0; e < n.length; e++) (0, n[e])(t);
          },
          function (e) {
            for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)
              (0, n[e])(void 0);
          },
        ),
        r
      );
    }
    var Va = N.S;
    N.S = function (e, t) {
      if (
        ((hd = He()),
        typeof t == `object` && t && typeof t.then == `function` && Ra(e, t),
        Ma !== null)
      )
        for (var n = bf; n !== null;) (ja(n, Ma), (n = n.next));
      if (((n = e.types), n !== null)) {
        for (var r = bf; r !== null;) (ja(r, n), (r = r.next));
        if (Ia !== 0) {
          ((r = Ma), r === null && (r = Ma = []));
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.indexOf(a) === -1 && r.push(a);
          }
        }
      }
      Va !== null && Va(e, t);
    };
    var Ha = xe(null);
    function Ua() {
      var e = Ha.current;
      return e === null ? $u.pooledCache : e;
    }
    function Wa(e, t) {
      t === null ? F(Ha, Ha.current) : F(Ha, t.pool);
    }
    function Ga() {
      var e = Ua();
      return e === null ? null : { parent: Oa._currentValue, pool: e };
    }
    var Ka = Error(s(460)),
      qa = Error(s(474)),
      Ja = Error(s(542)),
      Ya = { then: function () {} };
    function Xa(e) {
      return ((e = e.status), e === `fulfilled` || e === `rejected`);
    }
    function Za(e, t, n) {
      switch (
        ((n = e[n]),
        n === void 0 ? e.push(t) : n !== t && (t.then(vn, vn), (t = n)),
        t.status)
      ) {
        case `fulfilled`:
          return t.value;
        case `rejected`:
          throw (
            (e = t.reason),
            to(e),
            e === void 0 && !(`reason` in t) ? Error(s(600)) : e
          );
        default:
          if (typeof t.status == `string`) t.then(vn, vn);
          else {
            if (((e = $u), e !== null && 100 < e.shellSuspendCounter))
              throw Error(s(482));
            ((e = t),
              (e.status = `pending`),
              e.then(
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `fulfilled`), (n.value = e));
                  }
                },
                function (e) {
                  if (t.status === `pending`) {
                    var n = t;
                    ((n.status = `rejected`), (n.reason = e));
                  }
                },
              ));
          }
          switch (t.status) {
            case `fulfilled`:
              return t.value;
            case `rejected`:
              throw ((e = t.reason), to(e), e);
          }
          throw (($a = t), Ka);
      }
    }
    function Qa(e) {
      try {
        return (0, e._init)(e._payload);
      } catch (e) {
        throw typeof e == `object` && e && typeof e.then == `function`
          ? (($a = e), Ka)
          : e;
      }
    }
    var $a = null;
    function eo() {
      if ($a === null) throw Error(s(459));
      var e = $a;
      return (($a = null), e);
    }
    function to(e) {
      if (e === Ka || e === Ja) throw Error(s(483));
    }
    var no = null,
      ro = 0;
    function io(e) {
      var t = ro;
      return ((ro += 1), no === null && (no = []), Za(no, e, t));
    }
    function ao(e, t) {
      ((t = t.props.ref), (e.ref = t === void 0 ? null : t));
    }
    function oo(e, t) {
      throw t.$$typeof === ne
        ? Error(s(525))
        : ((e = Object.prototype.toString.call(t)),
          Error(
            s(
              31,
              e === `[object Object]`
                ? `object with keys {` + Object.keys(t).join(`, `) + `}`
                : e,
            ),
          ));
    }
    function so(e) {
      function t(t, n) {
        if (e) {
          var r = t.deletions;
          r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
        }
      }
      function n(n, r) {
        if (!e) return null;
        for (; r !== null;) (t(n, r), (r = r.sibling));
        return null;
      }
      function r(e) {
        for (var t = new Map(); e !== null;)
          (e.key === null ? t.set(e.index, e) : t.set(e.key, e),
            (e = e.sibling));
        return t;
      }
      function i(e, t) {
        return ((e = Pi(e, t)), (e.index = 0), (e.sibling = null), e);
      }
      function a(t, n, r) {
        return (
          (t.index = r),
          e
            ? ((r = t.alternate),
              r === null
                ? ((t.flags |= 0x8000002), n)
                : ((r = r.index), r < n ? ((t.flags |= 2), n) : r))
            : ((t.flags |= 1048576), n)
        );
      }
      function o(t) {
        return (e && t.alternate === null && (t.flags |= 0x8000002), t);
      }
      function c(e, t, n, r) {
        return t === null || t.tag !== 6
          ? ((t = Ri(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function l(e, t, n, r) {
        var a = n.type;
        return a === ae
          ? ((e = d(e, t, n.props.children, r, n.key)), ao(e, n), e)
          : t !== null &&
              (t.elementType === a ||
                (typeof a == `object` &&
                  a &&
                  a.$$typeof === O &&
                  Qa(a) === t.type))
            ? ((t = i(t, n.props)), ao(t, n), (t.return = e), t)
            : ((t = Ii(n.type, n.key, n.props, null, e.mode, r)),
              ao(t, n),
              (t.return = e),
              t);
      }
      function u(e, t, n, r) {
        return t === null ||
          t.tag !== 4 ||
          t.stateNode.containerInfo !== n.containerInfo ||
          t.stateNode.implementation !== n.implementation
          ? ((t = Bi(n, e.mode, r)), (t.return = e), t)
          : ((t = i(t, n.children || [])), (t.return = e), t);
      }
      function d(e, t, n, r, a) {
        return t === null || t.tag !== 7
          ? ((t = Li(n, e.mode, r, a)), (t.return = e), t)
          : ((t = i(t, n)), (t.return = e), t);
      }
      function f(e, t, n) {
        if (
          (typeof t == `string` && t !== ``) ||
          typeof t == `number` ||
          typeof t == `bigint`
        )
          return ((t = Ri(`` + t, e.mode, n)), (t.return = e), t);
        if (typeof t == `object` && t) {
          switch (t.$$typeof) {
            case re:
              return (
                (n = Ii(t.type, t.key, t.props, null, e.mode, n)),
                ao(n, t),
                (n.return = e),
                n
              );
            case ie:
              return ((t = Bi(t, e.mode, n)), (t.return = e), t);
            case O:
              return ((t = Qa(t)), f(e, t, n));
          }
          if (_e(t) || he(t))
            return ((t = Li(t, e.mode, n, null)), (t.return = e), t);
          if (typeof t.then == `function`) return f(e, io(t), n);
          if (t.$$typeof === le) return f(e, Ca(e, t), n);
          oo(e, t);
        }
        return null;
      }
      function p(e, t, n, r) {
        var i = t === null ? null : t.key;
        if (
          (typeof n == `string` && n !== ``) ||
          typeof n == `number` ||
          typeof n == `bigint`
        )
          return i === null ? c(e, t, `` + n, r) : null;
        if (typeof n == `object` && n) {
          switch (n.$$typeof) {
            case re:
              return n.key === i ? l(e, t, n, r) : null;
            case ie:
              return n.key === i ? u(e, t, n, r) : null;
            case O:
              return ((n = Qa(n)), p(e, t, n, r));
          }
          if (_e(n) || he(n)) return i === null ? d(e, t, n, r, null) : null;
          if (typeof n.then == `function`) return p(e, t, io(n), r);
          if (n.$$typeof === le) return p(e, t, Ca(e, n), r);
          oo(e, n);
        }
        return null;
      }
      function m(e, t, n, r, i) {
        if (
          (typeof r == `string` && r !== ``) ||
          typeof r == `number` ||
          typeof r == `bigint`
        )
          return ((e = e.get(n) || null), c(t, e, `` + r, i));
        if (typeof r == `object` && r) {
          switch (r.$$typeof) {
            case re:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                l(t, e, r, i)
              );
            case ie:
              return (
                (e = e.get(r.key === null ? n : r.key) || null),
                u(t, e, r, i)
              );
            case O:
              return ((r = Qa(r)), m(e, t, n, r, i));
          }
          if (_e(r) || he(r))
            return ((e = e.get(n) || null), d(t, e, r, i, null));
          if (typeof r.then == `function`) return m(e, t, n, io(r), i);
          if (r.$$typeof === le) return m(e, t, n, Ca(t, r), i);
          oo(t, r);
        }
        return null;
      }
      function h(i, o, s, c) {
        for (
          var l = null, u = null, d = o, h = (o = 0), g = null;
          d !== null && h < s.length;
          h++
        ) {
          d.index > h ? ((g = d), (d = null)) : (g = d.sibling);
          var _ = p(i, d, s[h], c);
          if (_ === null) {
            d === null && (d = g);
            break;
          }
          (e && d && _.alternate === null && t(i, d),
            (o = a(_, o, h)),
            u === null ? (l = _) : (u.sibling = _),
            (u = _),
            (d = g));
        }
        if (h === s.length) return (n(i, d), H && Xi(i, h), l);
        if (d === null) {
          for (; h < s.length; h++)
            ((d = f(i, s[h], c)),
              d !== null &&
                ((o = a(d, o, h)),
                u === null ? (l = d) : (u.sibling = d),
                (u = d)));
          return (H && Xi(i, h), l);
        }
        for (d = r(d); h < s.length; h++)
          ((g = m(d, i, h, s[h], c)),
            g !== null &&
              (e &&
                ((_ = g.alternate),
                _ !== null && d.delete(_.key === null ? h : _.key)),
              (o = a(g, o, h)),
              u === null ? (l = g) : (u.sibling = g),
              (u = g)));
        return (
          e &&
            d.forEach(function (e) {
              return t(i, e);
            }),
          H && Xi(i, h),
          l
        );
      }
      function g(i, o, c, l) {
        if (c == null) throw Error(s(151));
        for (
          var u = null, d = null, h = o, g = (o = 0), _ = null, v = c.next();
          h !== null && !v.done;
          g++, v = c.next()
        ) {
          h.index > g ? ((_ = h), (h = null)) : (_ = h.sibling);
          var y = p(i, h, v.value, l);
          if (y === null) {
            h === null && (h = _);
            break;
          }
          (e && h && y.alternate === null && t(i, h),
            (o = a(y, o, g)),
            d === null ? (u = y) : (d.sibling = y),
            (d = y),
            (h = _));
        }
        if (v.done) return (n(i, h), H && Xi(i, g), u);
        if (h === null) {
          for (; !v.done; g++, v = c.next())
            ((v = f(i, v.value, l)),
              v !== null &&
                ((o = a(v, o, g)),
                d === null ? (u = v) : (d.sibling = v),
                (d = v)));
          return (H && Xi(i, g), u);
        }
        for (h = r(h); !v.done; g++, v = c.next())
          ((v = m(h, i, g, v.value, l)),
            v !== null &&
              (e &&
                ((_ = v.alternate),
                _ !== null && h.delete(_.key === null ? g : _.key)),
              (o = a(v, o, g)),
              d === null ? (u = v) : (d.sibling = v),
              (d = v)));
        return (
          e &&
            h.forEach(function (e) {
              return t(i, e);
            }),
          H && Xi(i, g),
          u
        );
      }
      function _(e, r, a, c) {
        if (
          (typeof a == `object` &&
            a &&
            a.type === ae &&
            a.key === null &&
            a.props.ref === void 0 &&
            (a = a.props.children),
          typeof a == `object` && a)
        ) {
          switch (a.$$typeof) {
            case re:
              e: {
                for (var l = a.key; r !== null;) {
                  if (r.key === l) {
                    if (((l = a.type), l === ae)) {
                      if (r.tag === 7) {
                        (n(e, r.sibling),
                          (c = i(r, a.props.children)),
                          ao(c, a),
                          (c.return = e),
                          (e = c));
                        break e;
                      }
                    } else if (
                      r.elementType === l ||
                      (typeof l == `object` &&
                        l &&
                        l.$$typeof === O &&
                        Qa(l) === r.type)
                    ) {
                      (n(e, r.sibling),
                        (c = i(r, a.props)),
                        ao(c, a),
                        (c.return = e),
                        (e = c));
                      break e;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                a.type === ae
                  ? ((c = Li(a.props.children, e.mode, c, a.key)),
                    ao(c, a),
                    (c.return = e),
                    (e = c))
                  : ((c = Ii(a.type, a.key, a.props, null, e.mode, c)),
                    ao(c, a),
                    (c.return = e),
                    (e = c));
              }
              return o(e);
            case ie:
              e: {
                for (l = a.key; r !== null;) {
                  if (r.key === l) {
                    if (
                      r.tag === 4 &&
                      r.stateNode.containerInfo === a.containerInfo &&
                      r.stateNode.implementation === a.implementation
                    ) {
                      (n(e, r.sibling),
                        (c = i(r, a.children || [])),
                        (c.return = e),
                        (e = c));
                      break e;
                    }
                    n(e, r);
                    break;
                  }
                  (t(e, r), (r = r.sibling));
                }
                ((c = Bi(a, e.mode, c)), (c.return = e), (e = c));
              }
              return o(e);
            case O:
              return ((a = Qa(a)), _(e, r, a, c));
          }
          if (_e(a)) return h(e, r, a, c);
          if (he(a)) {
            if (((l = he(a)), typeof l != `function`)) throw Error(s(150));
            return ((a = l.call(a)), g(e, r, a, c));
          }
          if (typeof a.then == `function`) return _(e, r, io(a), c);
          if (a.$$typeof === le) return _(e, r, Ca(e, a), c);
          oo(e, a);
        }
        return (typeof a == `string` && a !== ``) ||
          typeof a == `number` ||
          typeof a == `bigint`
          ? ((a = `` + a),
            r !== null && r.tag === 6
              ? (n(e, r.sibling), (c = i(r, a)), (c.return = e), (e = c))
              : (n(e, r), (c = Ri(a, e.mode, c)), (c.return = e), (e = c)),
            o(e))
          : n(e, r);
      }
      return function (e, t, n, r) {
        try {
          ro = 0;
          var i = _(e, t, n, r);
          return ((no = null), i);
        } catch (t) {
          if (t === Ka || t === Ja) throw t;
          var a = Mi(29, t, null, e.mode);
          return ((a.lanes = r), (a.return = e), a);
        }
      };
    }
    var co = so(!0),
      lo = so(!1),
      uo = !1;
    function fo(e) {
      e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function po(e, t) {
      ((e = e.updateQueue),
        t.updateQueue === e &&
          (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null,
          }));
    }
    function mo(e) {
      return { lane: e, tag: 0, payload: null, callback: null, next: null };
    }
    function ho(e, t, n) {
      var r = e.updateQueue;
      if (r === null) return null;
      if (((r = r.shared), q & 2)) {
        var i = r.pending;
        return (
          i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
          (r.pending = t),
          (t = ki(e)),
          Oi(e, null, n),
          t
        );
      }
      return (Ti(e, r, t, n), ki(e));
    }
    function go(e, t, n) {
      if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194048))) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), _t(e, n));
      }
    }
    function _o(e, t) {
      var n = e.updateQueue,
        r = e.alternate;
      if (r !== null && ((r = r.updateQueue), n === r)) {
        var i = null,
          a = null;
        if (((n = n.firstBaseUpdate), n !== null)) {
          do {
            var o = {
              lane: n.lane,
              tag: n.tag,
              payload: n.payload,
              callback: null,
              next: null,
            };
            (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
          } while (n !== null);
          a === null ? (i = a = t) : (a = a.next = t);
        } else i = a = t;
        ((n = {
          baseState: r.baseState,
          firstBaseUpdate: i,
          lastBaseUpdate: a,
          shared: r.shared,
          callbacks: r.callbacks,
        }),
          (e.updateQueue = n));
      } else
        ((e = n.lastBaseUpdate),
          e === null ? (n.firstBaseUpdate = t) : (e.next = t),
          (n.lastBaseUpdate = t));
    }
    var vo = !1;
    function yo() {
      if (vo) {
        var e = La;
        if (e !== null) throw e;
      }
    }
    function bo(e, t, n, r) {
      vo = !1;
      var i = e.updateQueue;
      uo = !1;
      var a = i.firstBaseUpdate,
        o = i.lastBaseUpdate,
        s = i.shared.pending;
      if (s !== null) {
        i.shared.pending = null;
        var c = s,
          l = c.next;
        ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
        var u = e.alternate;
        u !== null &&
          ((u = u.updateQueue),
          (s = u.lastBaseUpdate),
          s !== o &&
            (s === null ? (u.firstBaseUpdate = l) : (s.next = l),
            (u.lastBaseUpdate = c)));
      }
      if (a !== null) {
        var d = i.baseState;
        ((o = 0), (u = l = c = null), (s = a));
        do {
          var f = s.lane & -536870913,
            p = f !== s.lane;
          if (p ? (Y & f) === f : (r & f) === f) {
            (f !== 0 && f === Ia && (vo = !0),
              u !== null &&
                (u = u.next =
                  {
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: null,
                    next: null,
                  }));
            e: {
              var m = e,
                h = s;
              f = t;
              var g = n;
              switch (h.tag) {
                case 1:
                  if (((m = h.payload), typeof m == `function`)) {
                    d = m.call(g, d, f);
                    break e;
                  }
                  d = m;
                  break e;
                case 3:
                  m.flags = (m.flags & -65537) | 128;
                case 0:
                  if (
                    ((m = h.payload),
                    (f = typeof m == `function` ? m.call(g, d, f) : m),
                    f == null)
                  )
                    break e;
                  d = T({}, d, f);
                  break e;
                case 2:
                  uo = !0;
              }
            }
            ((f = s.callback),
              f !== null &&
                ((e.flags |= 64),
                p && (e.flags |= 8192),
                (p = i.callbacks),
                p === null ? (i.callbacks = [f]) : p.push(f)));
          } else
            ((p = {
              lane: f,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            }),
              u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
              (o |= f));
          if (((s = s.next), s === null)) {
            if (((s = i.shared.pending), s === null)) break;
            ((p = s),
              (s = p.next),
              (p.next = null),
              (i.lastBaseUpdate = p),
              (i.shared.pending = null));
          }
        } while (1);
        (u === null && (c = d),
          (i.baseState = c),
          (i.firstBaseUpdate = l),
          (i.lastBaseUpdate = u),
          a === null && (i.shared.lanes = 0),
          (od |= o),
          (e.lanes = o),
          (e.memoizedState = d));
      }
    }
    function xo(e, t) {
      if (typeof e != `function`) throw Error(s(191, e));
      e.call(t);
    }
    function So(e, t) {
      var n = e.callbacks;
      if (n !== null)
        for (e.callbacks = null, e = 0; e < n.length; e++) xo(n[e], t);
    }
    var Co = xe(null),
      wo = xe(0);
    function To(e, t) {
      ((e = id), F(wo, e), F(Co, t), (id = e | t.baseLanes));
    }
    function Eo() {
      (F(wo, id), F(Co, Co.current));
    }
    function Do() {
      ((id = wo.current), Se(Co), Se(wo));
    }
    var Oo = xe(null),
      ko = null;
    function Ao(e) {
      var t = e.alternate;
      (F(Fo, Fo.current & 1),
        F(Oo, e),
        ko === null &&
          (t === null || Co.current !== null || t.memoizedState !== null) &&
          (ko = e));
    }
    function jo(e) {
      (F(Fo, Fo.current), F(Oo, e), ko === null && (ko = e));
    }
    function Mo(e) {
      e.tag === 22
        ? (F(Fo, Fo.current), F(Oo, e), ko === null && (ko = e))
        : No();
    }
    function No() {
      (F(Fo, Fo.current), F(Oo, Oo.current));
    }
    function Po(e) {
      (Se(Oo), ko === e && (ko = null), Se(Fo));
    }
    var Fo = xe(0);
    function Io(e, t) {
      (F(Oo, Oo.current), F(Fo, t));
    }
    function Lo(e) {
      (Se(Fo), Se(Oo), ko === e && (ko = null));
    }
    function Ro(e) {
      for (var t = e; t !== null;) {
        if (t.tag === 13) {
          var n = t.memoizedState;
          if (n !== null && ((n = n.dehydrated), n === null || om(n) || sm(n)))
            return t;
        } else if (
          t.tag === 19 &&
          t.memoizedProps.revealOrder !== `independent`
        ) {
          if (t.flags & 128) return t;
        } else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return null;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
      return null;
    }
    var zo = 0,
      W = null,
      G = null,
      Bo = null,
      Vo = !1,
      Ho = !1,
      Uo = !1,
      Wo = 0,
      Go = 0,
      Ko = null,
      qo = 0;
    function Jo() {
      throw Error(s(321));
    }
    function Yo(e, t) {
      if (t === null) return !1;
      for (var n = 0; n < t.length && n < e.length; n++)
        if (!Vr(e[n], t[n])) return !1;
      return !0;
    }
    function Xo(e, t, n, r, i, a) {
      return (
        (zo = a),
        (W = t),
        (t.memoizedState = null),
        (t.updateQueue = null),
        (t.lanes = 0),
        (N.H = e === null || e.memoizedState === null ? pc : mc),
        (Uo = !1),
        (a = n(r, i)),
        (Uo = !1),
        Ho && (a = Qo(t, n, r, i)),
        Zo(e),
        a
      );
    }
    function Zo(e) {
      N.H = fc;
      var t = G !== null && G.next !== null;
      if (((zo = 0), (Bo = G = W = null), (Vo = !1), (Go = 0), (Ko = null), t))
        throw Error(s(300));
      e === null ||
        jc ||
        ((e = e.dependencies), e !== null && ba(e) && (jc = !0));
    }
    function Qo(e, t, n, r) {
      W = e;
      var i = 0;
      do {
        if ((Ho && (Ko = null), (Go = 0), (Ho = !1), 25 <= i))
          throw Error(s(301));
        if (((i += 1), (Bo = G = null), e.updateQueue != null)) {
          var a = e.updateQueue;
          ((a.lastEffect = null),
            (a.events = null),
            (a.stores = null),
            a.memoCache != null && (a.memoCache.index = 0));
        }
        ((N.H = hc), (a = t(n, r)));
      } while (Ho);
      return a;
    }
    function $o() {
      var e = N.H,
        t = e.useState()[0];
      return (
        (t = typeof t.then == `function` ? os(t) : t),
        (e = e.useState()[0]),
        (G === null ? null : G.memoizedState) !== e && (W.flags |= 1024),
        t
      );
    }
    function es() {
      var e = Wo !== 0;
      return ((Wo = 0), e);
    }
    function ts(e, t, n) {
      ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
    }
    function ns(e) {
      if (Vo) {
        for (e = e.memoizedState; e !== null;) {
          var t = e.queue;
          (t !== null && (t.pending = null), (e = e.next));
        }
        Vo = !1;
      }
      ((zo = 0), (Bo = G = W = null), (Ho = !1), (Go = Wo = 0), (Ko = null));
    }
    function rs() {
      var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        Bo === null ? (W.memoizedState = Bo = e) : (Bo = Bo.next = e),
        Bo
      );
    }
    function is() {
      if (G === null) {
        var e = W.alternate;
        e = e === null ? null : e.memoizedState;
      } else e = G.next;
      var t = Bo === null ? W.memoizedState : Bo.next;
      if (t !== null) ((Bo = t), (G = e));
      else {
        if (e === null)
          throw W.alternate === null ? Error(s(467)) : Error(s(310));
        ((G = e),
          (e = {
            memoizedState: G.memoizedState,
            baseState: G.baseState,
            baseQueue: G.baseQueue,
            queue: G.queue,
            next: null,
          }),
          Bo === null ? (W.memoizedState = Bo = e) : (Bo = Bo.next = e));
      }
      return Bo;
    }
    function as() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function os(e) {
      var t = Go;
      return (
        (Go += 1),
        Ko === null && (Ko = []),
        (e = Za(Ko, e, t)),
        (t = W),
        (Bo === null ? t.memoizedState : Bo.next) === null &&
          ((t = t.alternate),
          (N.H = t === null || t.memoizedState === null ? pc : mc)),
        e
      );
    }
    function ss(e) {
      if (typeof e == `object` && e) {
        if (typeof e.then == `function`) return os(e);
        if (e.$$typeof === me) return;
        if (e.$$typeof === le) return Sa(e);
      }
      throw Error(s(438, String(e)));
    }
    function cs(e) {
      var t = null,
        n = W.updateQueue;
      if ((n !== null && (t = n.memoCache), t == null)) {
        var r = W.alternate;
        r !== null &&
          ((r = r.updateQueue),
          r !== null &&
            ((r = r.memoCache),
            r != null &&
              (t = {
                data: r.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              })));
      }
      if (
        (t ?? (t = { data: [], index: 0 }),
        n === null && ((n = as()), (W.updateQueue = n)),
        (n.memoCache = t),
        (n = t.data[t.index]),
        n === void 0)
      )
        for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = A;
      return (t.index++, n);
    }
    function ls(e, t) {
      return typeof t == `function` ? t(e) : t;
    }
    function us(e) {
      return ds(is(), G, e);
    }
    function ds(e, t, n) {
      var r = e.queue;
      if (r === null) throw Error(s(311));
      r.lastRenderedReducer = n;
      var i = e.baseQueue,
        a = r.pending;
      if (a !== null) {
        if (i !== null) {
          var o = i.next;
          ((i.next = a.next), (a.next = o));
        }
        ((t.baseQueue = i = a), (r.pending = null));
      }
      if (((a = e.baseState), i === null)) e.memoizedState = a;
      else {
        t = i.next;
        var c = (o = null),
          l = null,
          u = t,
          d = !1;
        do {
          var f = u.lane & -536870913;
          if (f === u.lane ? (zo & f) === f : (Y & f) === f) {
            var p = u.revertLane;
            if (p === 0)
              (l !== null &&
                (l = l.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null,
                  }),
                f === Ia && (d = !0));
            else if ((zo & p) === p) {
              ((u = u.next), p === Ia && (d = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: u.revertLane,
                gesture: null,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
                l === null ? ((c = l = f), (o = a)) : (l = l.next = f),
                (W.lanes |= p),
                (od |= p));
            ((f = u.action),
              Uo && n(a, f),
              (a = u.hasEagerState ? u.eagerState : n(a, f)));
          } else
            ((p = {
              lane: f,
              revertLane: u.revertLane,
              gesture: u.gesture,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
              l === null ? ((c = l = p), (o = a)) : (l = l.next = p),
              (W.lanes |= f),
              (od |= f));
          u = u.next;
        } while (u !== null && u !== t);
        if (
          (l === null ? (o = a) : (l.next = c),
          !Vr(a, e.memoizedState) && ((jc = !0), d && ((n = La), n !== null)))
        )
          throw n;
        ((e.memoizedState = a),
          (e.baseState = o),
          (e.baseQueue = l),
          (r.lastRenderedState = a));
      }
      return (i === null && (r.lanes = 0), [e.memoizedState, r.dispatch]);
    }
    function fs(e) {
      var t = is(),
        n = t.queue;
      if (n === null) throw Error(s(311));
      n.lastRenderedReducer = e;
      var r = n.dispatch,
        i = n.pending,
        a = t.memoizedState;
      if (i !== null) {
        n.pending = null;
        var o = (i = i.next);
        do ((a = e(a, o.action)), (o = o.next));
        while (o !== i);
        (Vr(a, t.memoizedState) || (jc = !0),
          (t.memoizedState = a),
          t.baseQueue === null && (t.baseState = a),
          (n.lastRenderedState = a));
      }
      return [a, r];
    }
    function ps(e, t, n) {
      var r = W,
        i = is(),
        a = H;
      if (a) {
        if (n === void 0) throw Error(s(407));
        n = n();
      } else n = t();
      var o = !Vr((G || i).memoizedState, n);
      if (
        (o && ((i.memoizedState = n), (jc = !0)),
        (i = i.queue),
        Rs(gs.bind(null, r, i, e), [e]),
        (e =
          i.getSnapshot !== t ||
          o ||
          (Bo !== null && !!(Bo.memoizedState.tag & 1))),
        Ns(e ? 9 : 8, { destroy: void 0 }, hs.bind(null, r, i, n, t), null),
        e)
      ) {
        if (((r.flags |= 2048), $u === null)) throw Error(s(349));
        a || zo & 127 || ms(r, t, n);
      }
      return n;
    }
    function ms(e, t, n) {
      ((e.flags |= 16384),
        (e = { getSnapshot: t, value: n }),
        (t = W.updateQueue),
        t === null
          ? ((t = as()), (W.updateQueue = t), (t.stores = [e]))
          : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
    }
    function hs(e, t, n, r) {
      ((t.value = n), (t.getSnapshot = r), _s(t) && vs(e));
    }
    function gs(e, t, n) {
      return n(function () {
        _s(t) && vs(e);
      });
    }
    function _s(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !Vr(e, n);
      } catch {
        return !0;
      }
    }
    function vs(e) {
      var t = Di(e, 2);
      t !== null && Pd(t, e, 2);
    }
    function ys(e) {
      var t = rs();
      if (typeof e == `function`) {
        var n = e;
        if (((e = n()), Uo)) {
          $e(!0);
          try {
            n();
          } finally {
            $e(!1);
          }
        }
      }
      return (
        (t.memoizedState = t.baseState = e),
        (t.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ls,
          lastRenderedState: e,
        }),
        t
      );
    }
    function bs(e, t, n, r) {
      return ((e.baseState = n), ds(e, G, typeof r == `function` ? r : ls));
    }
    function xs(e, t, n, r, i) {
      if (lc(e)) throw Error(s(485));
      if (((e = t.action), e !== null)) {
        var a = {
          payload: i,
          action: e,
          next: null,
          isTransition: !0,
          status: `pending`,
          value: null,
          reason: null,
          listeners: [],
          then: function (e) {
            a.listeners.push(e);
          },
        };
        (N.T === null ? (a.isTransition = !1) : n(!0),
          r(a),
          (n = t.pending),
          n === null
            ? ((a.next = t.pending = a), Ss(t, a))
            : ((a.next = n.next), (t.pending = n.next = a)));
      }
    }
    function Ss(e, t) {
      var n = t.action,
        r = t.payload,
        i = e.state;
      if (t.isTransition) {
        var a = N.T,
          o = {};
        ((o.types = a === null ? null : a.types), (N.T = o));
        try {
          var s = n(i, r),
            c = N.S;
          (c !== null && c(o, s), Cs(e, t, s));
        } catch (n) {
          Ts(e, t, n);
        } finally {
          (a !== null && o.types !== null && (a.types = o.types), (N.T = a));
        }
      } else
        try {
          ((a = n(i, r)), Cs(e, t, a));
        } catch (n) {
          Ts(e, t, n);
        }
    }
    function Cs(e, t, n) {
      typeof n == `object` && n && typeof n.then == `function`
        ? n.then(
            function (n) {
              ws(e, t, n);
            },
            function (n) {
              return Ts(e, t, n);
            },
          )
        : ws(e, t, n);
    }
    function ws(e, t, n) {
      ((t.status = `fulfilled`),
        (t.value = n),
        Es(t),
        (e.state = n),
        (t = e.pending),
        t !== null &&
          ((n = t.next),
          n === t
            ? (e.pending = null)
            : ((n = n.next), (t.next = n), Ss(e, n))));
    }
    function Ts(e, t, n) {
      var r = e.pending;
      if (((e.pending = null), r !== null)) {
        r = r.next;
        do ((t.status = `rejected`), (t.reason = n), Es(t), (t = t.next));
        while (t !== r);
      }
      e.action = null;
    }
    function Es(e) {
      e = e.listeners;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
    function Ds(e, t) {
      return t;
    }
    function Os(e, t) {
      if (H) {
        var n = $u.formState;
        if (n !== null) {
          e: {
            var r = W;
            if (H) {
              if (na) {
                t: {
                  for (var i = na, a = ia; i.nodeType !== 8;)
                    if (!a || ((i = lm(i.nextSibling)), i === null)) {
                      i = null;
                      break t;
                    }
                  ((a = i.data), (i = a === `F!` || a === `F` ? i : null));
                }
                if (i) {
                  ((na = lm(i.nextSibling)), (r = i.data === `F!`));
                  break e;
                }
              }
              U(r);
            }
            r = !1;
          }
          r && (t = n[0]);
        }
      }
      return (
        (n = rs()),
        (n.memoizedState = n.baseState = t),
        (r = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ds,
          lastRenderedState: t,
        }),
        (n.queue = r),
        (n = oc.bind(null, W, r)),
        (r.dispatch = n),
        (r = ys(!1)),
        (a = cc.bind(null, W, !1, r.queue)),
        (r = rs()),
        (i = { state: t, dispatch: null, action: e, pending: null }),
        (r.queue = i),
        (n = xs.bind(null, W, i, a, n)),
        (i.dispatch = n),
        (r.memoizedState = e),
        [t, n, !1]
      );
    }
    function ks(e) {
      return As(is(), G, e);
    }
    function As(e, t, n) {
      if (
        ((t = ds(e, t, Ds)[0]),
        (e = us(ls)[0]),
        typeof t == `object` && t && typeof t.then == `function`)
      )
        try {
          var r = os(t);
        } catch (e) {
          throw e === Ka ? Ja : e;
        }
      else r = t;
      t = is();
      var i = t.queue,
        a = i.dispatch;
      return (
        n !== t.memoizedState &&
          ((W.flags |= 2048),
          Ns(9, { destroy: void 0 }, js.bind(null, i, n), null)),
        [r, a, e]
      );
    }
    function js(e, t) {
      e.action = t;
    }
    function Ms(e) {
      var t = is(),
        n = G;
      if (n !== null) return As(t, n, e);
      (is(), (t = t.memoizedState), (n = is()));
      var r = n.queue.dispatch;
      return ((n.memoizedState = e), [t, r, !1]);
    }
    function Ns(e, t, n, r) {
      return (
        (e = { tag: e, create: n, deps: r, inst: t, next: null }),
        (t = W.updateQueue),
        t === null && ((t = as()), (W.updateQueue = t)),
        (n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e)),
        e
      );
    }
    function Ps() {
      return is().memoizedState;
    }
    function Fs(e, t, n, r) {
      var i = rs();
      ((W.flags |= e),
        (i.memoizedState = Ns(
          1 | t,
          { destroy: void 0 },
          n,
          r === void 0 ? null : r,
        )));
    }
    function Is(e, t, n, r) {
      var i = is();
      r = r === void 0 ? null : r;
      var a = i.memoizedState.inst;
      G !== null && r !== null && Yo(r, G.memoizedState.deps)
        ? (i.memoizedState = Ns(t, a, n, r))
        : ((W.flags |= e), (i.memoizedState = Ns(1 | t, a, n, r)));
    }
    function Ls(e, t) {
      Fs(8390656, 8, e, t);
    }
    function Rs(e, t) {
      Is(2048, 8, e, t);
    }
    function zs(e) {
      W.flags |= 4;
      var t = W.updateQueue;
      if (t === null) ((t = as()), (W.updateQueue = t), (t.events = [e]));
      else {
        var n = t.events;
        n === null ? (t.events = [e]) : n.push(e);
      }
    }
    function Bs(e) {
      var t = is().memoizedState;
      return (
        zs({ ref: t, nextImpl: e }),
        function () {
          if (q & 2) throw Error(s(440));
          return t.impl.apply(void 0, arguments);
        }
      );
    }
    function Vs(e, t) {
      return Is(4, 2, e, t);
    }
    function Hs(e, t) {
      return Is(4, 4, e, t);
    }
    function Us(e, t) {
      if (typeof t == `function`) {
        e = e();
        var n = t(e);
        return function () {
          typeof n == `function` ? n() : t(null);
        };
      }
      if (t != null)
        return (
          (e = e()),
          (t.current = e),
          function () {
            t.current = null;
          }
        );
    }
    function Ws(e, t, n) {
      ((n = n == null ? null : n.concat([e])),
        Is(4, 4, Us.bind(null, t, e), n));
    }
    function Gs() {}
    function Ks(e, t) {
      var n = is();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      return t !== null && Yo(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
    }
    function qs(e, t) {
      var n = is();
      t = t === void 0 ? null : t;
      var r = n.memoizedState;
      if (t !== null && Yo(t, r[1])) return r[0];
      if (((r = e()), Uo)) {
        $e(!0);
        try {
          e();
        } finally {
          $e(!1);
        }
      }
      return ((n.memoizedState = [r, t]), r);
    }
    function Js(e, t, n) {
      return n === void 0 || (zo & 0x40000000 && !(Y & 261930))
        ? (e.memoizedState = t)
        : ((e.memoizedState = n), (e = Md()), (W.lanes |= e), (od |= e), n);
    }
    function Ys(e, t, n, r) {
      return Vr(n, t)
        ? n
        : Co.current === null
          ? !(zo & 106) || (zo & 0x40000000 && !(Y & 261930))
            ? ((jc = !0), (e.memoizedState = n))
            : ((e = Md()), (W.lanes |= e), (od |= e), t)
          : ((e = Js(e, n, r)), Vr(e, t) || (jc = !0), e);
    }
    function Xs(e, t, n, r, i) {
      var a = P.p;
      P.p = a !== 0 && 8 > a ? a : 8;
      var o = N.T,
        s = {};
      ((s.types = o === null ? null : o.types), (N.T = s), cc(e, !1, t, n));
      try {
        var c = i(),
          l = N.S;
        (l !== null && l(s, c),
          typeof c == `object` && c && typeof c.then == `function`
            ? sc(e, t, Ba(c, r), jd(e))
            : sc(e, t, r, jd(e)));
      } catch (n) {
        sc(e, t, { then: function () {}, status: `rejected`, reason: n }, jd());
      } finally {
        ((P.p = a),
          o !== null && s.types !== null && (o.types = s.types),
          (N.T = o));
      }
    }
    function Zs() {}
    function Qs(e, t, n, r) {
      if (e.tag !== 5) throw Error(s(476));
      Xs(
        e,
        $s(e).queue,
        t,
        ve,
        n === null
          ? Zs
          : function () {
              return (ec(e), n(r));
            },
      );
    }
    function $s(e) {
      var t = e.memoizedState;
      if (t !== null) return t;
      t = {
        memoizedState: ve,
        baseState: ve,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: ls,
          lastRenderedState: ve,
        },
        next: null,
      };
      var n = {};
      return (
        (t.next = {
          memoizedState: n,
          baseState: n,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: ls,
            lastRenderedState: n,
          },
          next: null,
        }),
        (e.memoizedState = t),
        (e = e.alternate),
        e !== null && (e.memoizedState = t),
        t
      );
    }
    function ec(e) {
      var t = $s(e);
      (t.next === null && (t = e.alternate.memoizedState),
        sc(e, t.next.queue, {}, jd()));
    }
    function tc() {
      return Sa(sh);
    }
    function nc() {
      return is().memoizedState;
    }
    function rc() {
      return is().memoizedState;
    }
    function ic(e) {
      for (var t = e.return; t !== null;) {
        switch (t.tag) {
          case 24:
          case 3:
            var n = jd();
            e = mo(n);
            var r = ho(t, e, n);
            (r !== null && (Pd(r, t, n), go(r, t, n)),
              (t = { cache: ka() }),
              (e.payload = t));
            return;
        }
        t = t.return;
      }
    }
    function ac(e, t, n) {
      var r = jd();
      ((n = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        lc(e)
          ? uc(t, n)
          : ((n = Ei(e, t, n, r)), n !== null && (Pd(n, e, r), dc(n, t, r))));
    }
    function oc(e, t, n) {
      sc(e, t, n, jd());
    }
    function sc(e, t, n, r) {
      var i = {
        lane: r,
        revertLane: 0,
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (lc(e)) uc(t, i);
      else {
        var a = e.alternate;
        if (
          e.lanes === 0 &&
          (a === null || a.lanes === 0) &&
          ((a = t.lastRenderedReducer), a !== null)
        )
          try {
            var o = t.lastRenderedState,
              s = a(o, n);
            if (((i.hasEagerState = !0), (i.eagerState = s), Vr(s, o)))
              return (Ti(e, t, i, 0), $u === null && wi(), !1);
          } catch {}
        if (((n = Ei(e, t, i, r)), n !== null))
          return (Pd(n, e, r), dc(n, t, r), !0);
      }
      return !1;
    }
    function cc(e, t, n, r) {
      if (
        ((r = {
          lane: 2,
          revertLane: Pf(),
          gesture: null,
          action: r,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        lc(e))
      ) {
        if (t) throw Error(s(479));
      } else ((t = Ei(e, n, r, 2)), t !== null && Pd(t, e, 2));
    }
    function lc(e) {
      var t = e.alternate;
      return e === W || (t !== null && t === W);
    }
    function uc(e, t) {
      Ho = Vo = !0;
      var n = e.pending;
      (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
        (e.pending = t));
    }
    function dc(e, t, n) {
      if (n & 4194048) {
        var r = t.lanes;
        ((r &= e.pendingLanes), (n |= r), (t.lanes = n), _t(e, n));
      }
    }
    var fc = {
        readContext: Sa,
        use: ss,
        useCallback: Jo,
        useContext: Jo,
        useEffect: Jo,
        useImperativeHandle: Jo,
        useLayoutEffect: Jo,
        useInsertionEffect: Jo,
        useMemo: Jo,
        useReducer: Jo,
        useRef: Jo,
        useState: Jo,
        useDebugValue: Jo,
        useDeferredValue: Jo,
        useTransition: Jo,
        useSyncExternalStore: Jo,
        useId: Jo,
        useHostTransitionStatus: Jo,
        useFormState: Jo,
        useActionState: Jo,
        useOptimistic: Jo,
        useMemoCache: Jo,
        useCacheRefresh: Jo,
        useEffectEvent: Jo,
      },
      pc = {
        readContext: Sa,
        use: ss,
        useCallback: function (e, t) {
          return ((rs().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: Sa,
        useEffect: Ls,
        useImperativeHandle: function (e, t, n) {
          ((n = n == null ? null : n.concat([e])),
            Fs(4194308, 4, Us.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return Fs(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          Fs(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = rs();
          t = t === void 0 ? null : t;
          var r = e();
          if (Uo) {
            $e(!0);
            try {
              e();
            } finally {
              $e(!1);
            }
          }
          return ((n.memoizedState = [r, t]), r);
        },
        useReducer: function (e, t, n) {
          var r = rs();
          if (n !== void 0) {
            var i = n(t);
            if (Uo) {
              $e(!0);
              try {
                n(t);
              } finally {
                $e(!1);
              }
            }
          } else i = t;
          return (
            (r.memoizedState = r.baseState = i),
            (e = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: i,
            }),
            (r.queue = e),
            (e = e.dispatch = ac.bind(null, W, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = rs();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: function (e) {
          e = ys(e);
          var t = e.queue,
            n = oc.bind(null, W, t);
          return ((t.dispatch = n), [e.memoizedState, n]);
        },
        useDebugValue: Gs,
        useDeferredValue: function (e, t) {
          return Js(rs(), e, t);
        },
        useTransition: function () {
          var e = ys(!1);
          return (
            (e = Xs.bind(null, W, e.queue, !0, !1)),
            (rs().memoizedState = e),
            [!1, e]
          );
        },
        useSyncExternalStore: function (e, t, n) {
          var r = W,
            i = rs();
          if (H) {
            if (n === void 0) throw Error(s(407));
            n = n();
          } else {
            if (((n = t()), $u === null)) throw Error(s(349));
            Y & 127 || ms(r, t, n);
          }
          i.memoizedState = n;
          var a = { value: n, getSnapshot: t };
          return (
            (i.queue = a),
            Ls(gs.bind(null, r, a, e), [e]),
            (r.flags |= 2048),
            Ns(9, { destroy: void 0 }, hs.bind(null, r, a, n, t), null),
            n
          );
        },
        useId: function () {
          var e = rs(),
            t = $u.identifierPrefix;
          if (H) {
            var n = Yi,
              r = Ji;
            ((n = (r & ~(1 << (32 - et(r) - 1))).toString(32) + n),
              (t = `_` + t + `R_` + n),
              (n = Wo++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `_`));
          } else ((n = qo++), (t = `_` + t + `r_` + n.toString(32) + `_`));
          return (e.memoizedState = t);
        },
        useHostTransitionStatus: tc,
        useFormState: Os,
        useActionState: Os,
        useOptimistic: function (e) {
          var t = rs();
          t.memoizedState = t.baseState = e;
          var n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (t.queue = n),
            (t = cc.bind(null, W, !0, n)),
            (n.dispatch = t),
            [e, t]
          );
        },
        useMemoCache: cs,
        useCacheRefresh: function () {
          return (rs().memoizedState = ic.bind(null, W));
        },
        useEffectEvent: function (e) {
          var t = rs(),
            n = { impl: e };
          return (
            (t.memoizedState = n),
            function () {
              if (q & 2) throw Error(s(440));
              return n.impl.apply(void 0, arguments);
            }
          );
        },
      },
      mc = {
        readContext: Sa,
        use: ss,
        useCallback: Ks,
        useContext: Sa,
        useEffect: Rs,
        useImperativeHandle: Ws,
        useInsertionEffect: Vs,
        useLayoutEffect: Hs,
        useMemo: qs,
        useReducer: us,
        useRef: Ps,
        useState: function () {
          return us(ls);
        },
        useDebugValue: Gs,
        useDeferredValue: function (e, t) {
          return Ys(is(), G.memoizedState, e, t);
        },
        useTransition: function () {
          var e = us(ls)[0],
            t = is().memoizedState;
          return [typeof e == `boolean` ? e : os(e), t];
        },
        useSyncExternalStore: ps,
        useId: nc,
        useHostTransitionStatus: tc,
        useFormState: ks,
        useActionState: ks,
        useOptimistic: function (e, t) {
          return bs(is(), G, e, t);
        },
        useMemoCache: cs,
        useCacheRefresh: rc,
        useEffectEvent: Bs,
      },
      hc = {
        readContext: Sa,
        use: ss,
        useCallback: Ks,
        useContext: Sa,
        useEffect: Rs,
        useImperativeHandle: Ws,
        useInsertionEffect: Vs,
        useLayoutEffect: Hs,
        useMemo: qs,
        useReducer: fs,
        useRef: Ps,
        useState: function () {
          return fs(ls);
        },
        useDebugValue: Gs,
        useDeferredValue: function (e, t) {
          var n = is();
          return G === null ? Js(n, e, t) : Ys(n, G.memoizedState, e, t);
        },
        useTransition: function () {
          var e = fs(ls)[0],
            t = is().memoizedState;
          return [typeof e == `boolean` ? e : os(e), t];
        },
        useSyncExternalStore: ps,
        useId: nc,
        useHostTransitionStatus: tc,
        useFormState: Ms,
        useActionState: Ms,
        useOptimistic: function (e, t) {
          var n = is();
          return G === null
            ? ((n.baseState = e), [e, n.queue.dispatch])
            : bs(n, G, e, t);
        },
        useMemoCache: cs,
        useCacheRefresh: rc,
        useEffectEvent: Bs,
      };
    function gc(e, t, n, r) {
      ((t = e.memoizedState),
        (n = n(r, t)),
        (n = n == null ? t : T({}, t, n)),
        (e.memoizedState = n),
        e.lanes === 0 && (e.updateQueue.baseState = n));
    }
    var _c = {
      enqueueSetState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = mo(r);
        ((i.payload = t),
          n != null && (i.callback = n),
          (t = ho(e, i, r)),
          t !== null && (Pd(t, e, r), go(t, e, r)));
      },
      enqueueReplaceState: function (e, t, n) {
        e = e._reactInternals;
        var r = jd(),
          i = mo(r);
        ((i.tag = 1),
          (i.payload = t),
          n != null && (i.callback = n),
          (t = ho(e, i, r)),
          t !== null && (Pd(t, e, r), go(t, e, r)));
      },
      enqueueForceUpdate: function (e, t) {
        e = e._reactInternals;
        var n = jd(),
          r = mo(n);
        ((r.tag = 2),
          t != null && (r.callback = t),
          (t = ho(e, r, n)),
          t !== null && (Pd(t, e, n), go(t, e, n)));
      },
    };
    function vc(e, t, n, r, i, a, o) {
      return (
        (e = e.stateNode),
        typeof e.shouldComponentUpdate == `function`
          ? e.shouldComponentUpdate(r, a, o)
          : t.prototype && t.prototype.isPureReactComponent
            ? !Hr(n, r) || !Hr(i, a)
            : !0
      );
    }
    function yc(e, t, n, r) {
      ((e = t.state),
        typeof t.componentWillReceiveProps == `function` &&
          t.componentWillReceiveProps(n, r),
        typeof t.UNSAFE_componentWillReceiveProps == `function` &&
          t.UNSAFE_componentWillReceiveProps(n, r),
        t.state !== e && _c.enqueueReplaceState(t, t.state, null));
    }
    function bc(e, t) {
      var n = t;
      if (`ref` in t) for (var r in ((n = {}), t)) r !== `ref` && (n[r] = t[r]);
      if ((e = e.defaultProps))
        for (var i in (n === t && (n = T({}, n)), e))
          n[i] === void 0 && (n[i] = e[i]);
      return n;
    }
    function xc(e) {
      bi(e);
    }
    function Sc(e) {
      console.error(e);
    }
    function Cc(e) {
      bi(e);
    }
    function wc(e, t) {
      try {
        (0, e.onUncaughtError)(t.value, { componentStack: t.stack });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Tc(e, t, n) {
      try {
        (0, e.onCaughtError)(n.value, {
          componentStack: n.stack,
          errorBoundary: t.tag === 1 ? t.stateNode : null,
        });
      } catch (e) {
        setTimeout(function () {
          throw e;
        });
      }
    }
    function Ec(e, t, n) {
      return (
        (n = mo(n)),
        (n.tag = 3),
        (n.payload = { element: null }),
        (n.callback = function () {
          wc(e, t);
        }),
        n
      );
    }
    function Dc(e) {
      return ((e = mo(e)), (e.tag = 3), e);
    }
    function Oc(e, t, n, r) {
      var i = n.type.getDerivedStateFromError;
      if (typeof i == `function`) {
        var a = r.value;
        ((e.payload = function () {
          return i(a);
        }),
          (e.callback = function () {
            Tc(t, n, r);
          }));
      }
      var o = n.stateNode;
      o !== null &&
        typeof o.componentDidCatch == `function` &&
        (e.callback = function () {
          (Tc(t, n, r),
            typeof i != `function` &&
              (vd === null ? (vd = new Set([this])) : vd.add(this)));
          var e = r.stack;
          this.componentDidCatch(r.value, {
            componentStack: e === null ? `` : e,
          });
        });
    }
    function kc(e, t, n, r, i) {
      if (
        ((n.flags |= 32768),
        typeof r == `object` && r && typeof r.then == `function`)
      ) {
        if (
          ((t = n.alternate),
          t !== null && ya(t, n, i, !0),
          (n = Oo.current),
          n !== null)
        ) {
          switch (n.tag) {
            case 31:
            case 13:
            case 19:
              return (
                ko === null
                  ? Kd()
                  : n.alternate === null && ad === 0 && (ad = 3),
                (n.flags &= -257),
                (n.flags |= 65536),
                (n.lanes = i),
                r === Ya
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null ? (n.updateQueue = new Set([r])) : t.add(r),
                    mf(e, r, i)),
                !1
              );
            case 22:
              return (
                (n.flags |= 65536),
                r === Ya
                  ? (n.flags |= 16384)
                  : ((t = n.updateQueue),
                    t === null
                      ? ((t = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([r]),
                        }),
                        (n.updateQueue = t))
                      : ((n = t.retryQueue),
                        n === null ? (t.retryQueue = new Set([r])) : n.add(r)),
                    mf(e, r, i)),
                !1
              );
          }
          throw Error(s(435, n.tag));
        }
        return (mf(e, r, i), Kd(), !1);
      }
      if (H)
        return (
          (t = Oo.current),
          t === null
            ? (r !== aa && ((t = Error(s(423), { cause: r })), da(Hi(t, n))),
              (e = e.current.alternate),
              (e.flags |= 65536),
              (i &= -i),
              (e.lanes |= i),
              (r = Hi(r, n)),
              (i = Ec(e.stateNode, r, i)),
              _o(e, i),
              ad !== 4 && (ad = 2))
            : (!(t.flags & 65536) && (t.flags |= 256),
              (t.flags |= 65536),
              (t.lanes = i),
              r !== aa && ((e = Error(s(422), { cause: r })), da(Hi(e, n)))),
          !1
        );
      var a = Error(s(520), { cause: r });
      if (
        ((a = Hi(a, n)),
        dd === null ? (dd = [a]) : dd.push(a),
        ad !== 4 && (ad = 2),
        t === null)
      )
        return !0;
      ((r = Hi(r, n)), (n = t));
      do {
        switch (n.tag) {
          case 3:
            return (
              (n.flags |= 65536),
              (e = i & -i),
              (n.lanes |= e),
              (e = Ec(n.stateNode, r, e)),
              _o(n, e),
              !1
            );
          case 1:
            if (
              ((t = n.type),
              (a = n.stateNode),
              !(n.flags & 128) &&
                (typeof t.getDerivedStateFromError == `function` ||
                  (a !== null &&
                    typeof a.componentDidCatch == `function` &&
                    (vd === null || !vd.has(a)))))
            )
              return (
                (n.flags |= 65536),
                (i &= -i),
                (n.lanes |= i),
                (i = Dc(i)),
                Oc(i, e, n, r),
                _o(n, i),
                !1
              );
            break;
          case 22:
            if (n.memoizedState !== null) return ((n.flags |= 65536), !1);
        }
        n = n.return;
      } while (n !== null);
      return !1;
    }
    var Ac = Error(s(461)),
      jc = !1;
    function Mc(e, t, n, r) {
      t.child = e === null ? lo(t, null, n, r) : co(t, e.child, n, r);
    }
    function Nc(e, t, n, r, i) {
      n = n.render;
      var a = t.ref;
      if (`ref` in r) {
        var o = {};
        for (var s in r) s !== `ref` && (o[s] = r[s]);
      } else o = r;
      return (
        xa(t),
        (r = Xo(e, t, n, o, a, i)),
        (s = es()),
        e !== null && !jc
          ? (ts(e, t, i), sl(e, t, i))
          : (H && s && Qi(t), (t.flags |= 1), Mc(e, t, r, i), t.child)
      );
    }
    function Pc(e, t, n, r, i) {
      if (e === null) {
        var a = n.type;
        return typeof a == `function` &&
          !Ni(a) &&
          a.defaultProps === void 0 &&
          n.compare === null
          ? ((t.tag = 15), (t.type = a), Fc(e, t, a, r, i))
          : ((e = Ii(n.type, null, r, t, t.mode, i)),
            (e.ref = t.ref),
            (e.return = t),
            (t.child = e));
      }
      if (((a = e.child), !cl(e, i))) {
        var o = a.memoizedProps;
        if (
          ((n = n.compare),
          (n = n === null ? Hr : n),
          n(o, r) && e.ref === t.ref)
        )
          return sl(e, t, i);
      }
      return (
        (t.flags |= 1),
        (e = Pi(a, r)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e)
      );
    }
    function Fc(e, t, n, r, i) {
      if (e !== null) {
        var a = e.memoizedProps;
        if (Hr(a, r) && e.ref === t.ref) {
          if (((jc = !1), (t.pendingProps = r = a), cl(e, i)))
            e.flags & 131072 && (jc = !0);
          else return ((t.lanes = e.lanes), sl(e, t, i));
        }
      }
      return Uc(e, t, n, r, i);
    }
    function Ic(e, t, n, r) {
      var i = r.children,
        a = e === null ? null : e.memoizedState;
      if (
        (e === null &&
          t.stateNode === null &&
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        r.mode === `hidden`)
      ) {
        if (t.flags & 128) {
          if (((a = a === null ? n : a.baseLanes | n), e !== null)) {
            for (r = t.child = e.child, i = 0; r !== null;)
              ((i = i | r.lanes | r.childLanes), (r = r.sibling));
            r = i & ~a;
          } else ((r = 0), (t.child = null));
          return Rc(e, t, a, n, r);
        }
        if (n & 536870912)
          ((t.memoizedState = { baseLanes: 0, cachePool: null }),
            e !== null && Wa(t, a === null ? null : a.cachePool),
            a === null ? Eo() : To(t, a),
            Mo(t));
        else
          return (
            (r = t.lanes = 536870912),
            Rc(e, t, a === null ? n : a.baseLanes | n, n, r)
          );
      } else
        a === null
          ? (e !== null && Wa(t, null), Eo(), No())
          : (Wa(t, a.cachePool), To(t, a), No(), (t.memoizedState = null));
      return (Mc(e, t, i, n), t.child);
    }
    function Lc(e, t) {
      return (
        (e !== null && e.tag === 22) ||
          t.stateNode !== null ||
          (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        t.sibling
      );
    }
    function Rc(e, t, n, r, i) {
      var a = Ua();
      return (
        (a = a === null ? null : { parent: Oa._currentValue, pool: a }),
        (t.memoizedState = { baseLanes: n, cachePool: a }),
        e !== null && Wa(t, null),
        Eo(),
        Mo(t),
        e !== null && ya(e, t, r, !0),
        (t.childLanes = i),
        null
      );
    }
    function zc(e, t) {
      return (
        (t = Qc({ mode: t.mode, children: t.children }, e.mode)),
        (t.ref = e.ref),
        (e.child = t),
        (t.return = e),
        t
      );
    }
    function Bc(e, t, n) {
      return (
        co(t, e.child, null, n),
        (e = zc(t, t.pendingProps)),
        (e.flags |= 2),
        Po(t),
        (t.memoizedState = null),
        e
      );
    }
    function Vc(e, t, n) {
      var r = t.pendingProps,
        i = !!(t.flags & 128);
      if (((t.flags &= -129), e === null)) {
        if (H) {
          if (r.mode === `hidden`)
            return (
              (e = zc(t, r)),
              (t.lanes = 536870912),
              (e.memoizedState = { baseLanes: 0, cachePool: null }),
              Lc(null, e)
            );
          if (
            (jo(t),
            (e = na)
              ? ((e = am(e, ia)),
                (e = e !== null && e.data === `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: qi === null ? null : { id: Ji, overflow: Yi },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = zi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ta = t),
                  (na = null)))
              : (e = null),
            e === null)
          )
            throw U(t);
          return ((t.lanes = 536870912), null);
        }
        return zc(t, r);
      }
      var a = e.memoizedState;
      if (a !== null) {
        var o = a.dehydrated;
        if ((jo(t), i)) {
          if (t.flags & 256) ((t.flags &= -257), (t = Bc(e, t, n)));
          else if (t.memoizedState !== null)
            ((t.child = e.child), (t.flags |= 128), (t = null));
          else throw Error(s(558));
        } else if (
          (jc || ya(e, t, n, !1), (i = (n & e.childLanes) !== 0), jc || i)
        ) {
          if (Co.current === null) {
            if (
              ((r = $u),
              r !== null && ((o = vt(r, n)), o !== 0 && o !== a.retryLane))
            )
              throw ((a.retryLane = o), Di(e, o), Pd(r, e, o), Ac);
            Kd();
          }
          t = Bc(e, t, n);
        } else
          ((e = a.treeContext),
            (na = lm(o.nextSibling)),
            (ta = t),
            (H = !0),
            (ra = null),
            (ia = !1),
            e !== null && ea(t, e),
            (t = zc(t, r)),
            (t.flags |= 0x8001000));
        return t;
      }
      return (
        (e = Pi(e.child, { mode: r.mode, children: r.children })),
        (e.ref = t.ref),
        (t.child = e),
        (e.return = t),
        e
      );
    }
    function Hc(e, t) {
      var n = t.ref;
      if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
      else {
        if (typeof n != `function` && typeof n != `object`) throw Error(s(284));
        (e === null || e.ref !== n) && (t.flags |= 4194816);
      }
    }
    function Uc(e, t, n, r, i) {
      return (
        xa(t),
        (n = Xo(e, t, n, r, void 0, i)),
        (r = es()),
        e !== null && !jc
          ? (ts(e, t, i), sl(e, t, i))
          : (H && r && Qi(t), (t.flags |= 1), Mc(e, t, n, i), t.child)
      );
    }
    function Wc(e, t, n, r, i, a) {
      return (
        xa(t),
        (t.updateQueue = null),
        (n = Qo(t, r, n, i)),
        Zo(e),
        (r = es()),
        e !== null && !jc
          ? (ts(e, t, a), sl(e, t, a))
          : (H && r && Qi(t), (t.flags |= 1), Mc(e, t, n, a), t.child)
      );
    }
    function Gc(e, t, n, r, i) {
      if ((xa(t), t.stateNode === null)) {
        var a = Ai,
          o = n.contextType;
        (typeof o == `object` && o && (a = Sa(o)),
          (a = new n(r, a)),
          (t.memoizedState =
            a.state !== null && a.state !== void 0 ? a.state : null),
          (a.updater = _c),
          (t.stateNode = a),
          (a._reactInternals = t),
          (a = t.stateNode),
          (a.props = r),
          (a.state = t.memoizedState),
          (a.refs = {}),
          fo(t),
          (o = n.contextType),
          (a.context = typeof o == `object` && o ? Sa(o) : Ai),
          (a.state = t.memoizedState),
          (o = n.getDerivedStateFromProps),
          typeof o == `function` &&
            (gc(t, n, o, r), (a.state = t.memoizedState)),
          typeof n.getDerivedStateFromProps == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function` ||
            (typeof a.UNSAFE_componentWillMount != `function` &&
              typeof a.componentWillMount != `function`) ||
            ((o = a.state),
            typeof a.componentWillMount == `function` && a.componentWillMount(),
            typeof a.UNSAFE_componentWillMount == `function` &&
              a.UNSAFE_componentWillMount(),
            o !== a.state && _c.enqueueReplaceState(a, a.state, null),
            bo(t, r, a, i),
            yo(),
            (a.state = t.memoizedState)),
          typeof a.componentDidMount == `function` && (t.flags |= 4194308),
          (r = !0));
      } else if (e === null) {
        a = t.stateNode;
        var s = t.memoizedProps,
          c = bc(n, s);
        a.props = c;
        var l = a.context,
          u = n.contextType;
        ((o = Ai), typeof u == `object` && u && (o = Sa(u)));
        var d = n.getDerivedStateFromProps;
        ((u =
          typeof d == `function` ||
          typeof a.getSnapshotBeforeUpdate == `function`),
          (s = t.pendingProps !== s),
          u ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((s || l !== o) && yc(t, a, r, o)),
          (uo = !1));
        var f = t.memoizedState;
        ((a.state = f),
          bo(t, r, a, i),
          yo(),
          (l = t.memoizedState),
          s || f !== l || uo
            ? (typeof d == `function` &&
                (gc(t, n, d, r), (l = t.memoizedState)),
              (c = uo || vc(t, n, c, r, f, l, o))
                ? (u ||
                    (typeof a.UNSAFE_componentWillMount != `function` &&
                      typeof a.componentWillMount != `function`) ||
                    (typeof a.componentWillMount == `function` &&
                      a.componentWillMount(),
                    typeof a.UNSAFE_componentWillMount == `function` &&
                      a.UNSAFE_componentWillMount()),
                  typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308))
                : (typeof a.componentDidMount == `function` &&
                    (t.flags |= 4194308),
                  (t.memoizedProps = r),
                  (t.memoizedState = l)),
              (a.props = r),
              (a.state = l),
              (a.context = o),
              (r = c))
            : (typeof a.componentDidMount == `function` && (t.flags |= 4194308),
              (r = !1)));
      } else {
        ((a = t.stateNode),
          po(e, t),
          (o = t.memoizedProps),
          (u = bc(n, o)),
          (a.props = u),
          (d = t.pendingProps),
          (f = a.context),
          (l = n.contextType),
          (c = Ai),
          typeof l == `object` && l && (c = Sa(l)),
          (s = n.getDerivedStateFromProps),
          (l =
            typeof s == `function` ||
            typeof a.getSnapshotBeforeUpdate == `function`) ||
            (typeof a.UNSAFE_componentWillReceiveProps != `function` &&
              typeof a.componentWillReceiveProps != `function`) ||
            ((o !== d || f !== c) && yc(t, a, r, c)),
          (uo = !1),
          (f = t.memoizedState),
          (a.state = f),
          bo(t, r, a, i),
          yo());
        var p = t.memoizedState;
        o !== d ||
        f !== p ||
        uo ||
        (e !== null && e.dependencies !== null && ba(e.dependencies))
          ? (typeof s == `function` && (gc(t, n, s, r), (p = t.memoizedState)),
            (u =
              uo ||
              vc(t, n, u, r, f, p, c) ||
              (e !== null && e.dependencies !== null && ba(e.dependencies)))
              ? (l ||
                  (typeof a.UNSAFE_componentWillUpdate != `function` &&
                    typeof a.componentWillUpdate != `function`) ||
                  (typeof a.componentWillUpdate == `function` &&
                    a.componentWillUpdate(r, p, c),
                  typeof a.UNSAFE_componentWillUpdate == `function` &&
                    a.UNSAFE_componentWillUpdate(r, p, c)),
                typeof a.componentDidUpdate == `function` && (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate == `function` &&
                  (t.flags |= 1024))
              : (typeof a.componentDidUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                typeof a.getSnapshotBeforeUpdate != `function` ||
                  (o === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (t.memoizedProps = r),
                (t.memoizedState = p)),
            (a.props = r),
            (a.state = p),
            (a.context = c),
            (r = u))
          : (typeof a.componentDidUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != `function` ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (r = !1));
      }
      return (
        (a = r),
        Hc(e, t),
        (r = !!(t.flags & 128)),
        a || r
          ? ((a = t.stateNode),
            (n =
              r && typeof n.getDerivedStateFromError != `function`
                ? null
                : a.render()),
            (t.flags |= 1),
            e !== null && r
              ? ((t.child = co(t, e.child, null, i)),
                (t.child = co(t, null, n, i)))
              : Mc(e, t, n, i),
            (t.memoizedState = a.state),
            (e = t.child))
          : (e = sl(e, t, i)),
        e
      );
    }
    function Kc(e, t, n, r) {
      return (la(), (t.flags |= 256), Mc(e, t, n, r), t.child);
    }
    var qc = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function Jc(e) {
      return { baseLanes: e, cachePool: Ga() };
    }
    function Yc(e, t, n) {
      return ((e = e === null ? 0 : e.childLanes & ~n), t && (e |= ld), e);
    }
    function Xc(e, t, n) {
      var r = t.pendingProps,
        i = !1,
        a = !!(t.flags & 128),
        o;
      if (
        ((o = a) ||
          (o =
            e !== null && e.memoizedState === null ? !1 : !!(Fo.current & 2)),
        o && ((i = !0), (t.flags &= -129)),
        (o = !!(t.flags & 32)),
        (t.flags &= -33),
        e === null)
      ) {
        if (H) {
          if (
            (i ? Ao(t) : No(),
            (e = na)
              ? ((e = am(e, ia)),
                (e = e !== null && e.data !== `&` ? e : null),
                e !== null &&
                  ((t.memoizedState = {
                    dehydrated: e,
                    treeContext: qi === null ? null : { id: Ji, overflow: Yi },
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (n = zi(e)),
                  (n.return = t),
                  (t.child = n),
                  (ta = t),
                  (na = null)))
              : (e = null),
            e === null)
          )
            throw U(t);
          return ((t.lanes = sm(e) ? 32 : 536870912), null);
        }
        return (
          (a = r.children),
          (r = r.fallback),
          i
            ? (No(),
              (i = t.mode),
              (a = Qc({ mode: `hidden`, children: a }, i)),
              (r = Li(r, i, n, null)),
              (a.return = t),
              (r.return = t),
              (a.sibling = r),
              (t.child = a),
              (r = t.child),
              (r.memoizedState = Jc(n)),
              (r.childLanes = Yc(e, o, n)),
              (t.memoizedState = qc),
              Lc(null, r))
            : (Ao(t), Zc(t, a))
        );
      }
      var s = e.memoizedState;
      if (s !== null) {
        var c = s.dehydrated;
        if (c !== null) return el(e, t, a, o, r, c, s, n);
      }
      return i
        ? (No(),
          (i = r.fallback),
          (a = t.mode),
          (s = e.child),
          (c = s.sibling),
          (r = Pi(s, { mode: `hidden`, children: r.children })),
          (r.subtreeFlags = s.subtreeFlags & 0x47f00000),
          c === null
            ? ((i = Li(i, a, n, null)), (i.flags |= 2))
            : (i = Pi(c, i)),
          (i.return = t),
          (r.return = t),
          (r.sibling = i),
          (t.child = r),
          Lc(null, r),
          (r = t.child),
          (i = e.child.memoizedState),
          i === null
            ? (i = Jc(n))
            : ((a = i.cachePool),
              a === null
                ? (a = Ga())
                : ((s = Oa._currentValue),
                  (a = a.parent === s ? a : { parent: s, pool: s })),
              (i = { baseLanes: i.baseLanes | n, cachePool: a })),
          (r.memoizedState = i),
          (r.childLanes = Yc(e, o, n)),
          (t.memoizedState = qc),
          Lc(e.child, r))
        : (Ao(t),
          (n = e.child),
          (e = n.sibling),
          (n = Pi(n, { mode: `visible`, children: r.children })),
          (n.return = t),
          (n.sibling = null),
          e !== null &&
            ((o = t.deletions),
            o === null ? ((t.deletions = [e]), (t.flags |= 16)) : o.push(e)),
          (t.child = n),
          (t.memoizedState = null),
          n);
    }
    function Zc(e, t) {
      return (
        (t = Qc({ mode: `visible`, children: t }, e.mode)),
        (t.return = e),
        (e.child = t)
      );
    }
    function Qc(e, t) {
      return ((e = Mi(22, e, null, t)), (e.lanes = 0), e);
    }
    function $c(e, t, n) {
      return (
        co(t, e.child, null, n),
        (e = Zc(t, t.pendingProps.children)),
        (e.flags |= 2),
        (t.memoizedState = null),
        e
      );
    }
    function el(e, t, n, r, i, a, o, c) {
      if (n)
        return t.flags & 256
          ? (Ao(t), (t.flags &= -257), $c(e, t, c))
          : t.memoizedState === null
            ? (No(),
              (a = i.fallback),
              (o = t.mode),
              (i = Qc({ mode: `visible`, children: i.children }, o)),
              (a = Li(a, o, c, null)),
              (a.flags |= 2),
              (i.return = t),
              (a.return = t),
              (i.sibling = a),
              (t.child = i),
              co(t, e.child, null, c),
              (i = t.child),
              (i.memoizedState = Jc(c)),
              (i.childLanes = Yc(e, r, c)),
              (t.memoizedState = qc),
              Lc(null, i))
            : (No(), (t.child = e.child), (t.flags |= 128), null);
      if ((Ao(t), sm(a))) {
        if ((r = a.nextSibling && a.nextSibling.dataset)) var l = r.dgst;
        return (
          (r = l),
          r !== `` &&
            ((i = Error(s(419))),
            (i.stack = ``),
            (i.digest = r),
            da({ value: i, source: null, stack: null })),
          $c(e, t, c)
        );
      }
      if ((jc || ya(e, t, c, !1), (r = (c & e.childLanes) !== 0), jc || r)) {
        if (Co.current !== null) return $c(e, t, c);
        if (
          ((r = $u),
          r !== null && ((i = vt(r, c)), i !== 0 && i !== o.retryLane))
        )
          throw ((o.retryLane = i), Di(e, i), Pd(r, e, i), Ac);
        return (om(a) || Kd(), $c(e, t, c));
      }
      return om(a)
        ? ((t.flags |= 192), (t.child = e.child), null)
        : ((e = o.treeContext),
          (na = lm(a.nextSibling)),
          (ta = t),
          (H = !0),
          (ra = null),
          (ia = !1),
          e !== null && ea(t, e),
          (t = Zc(t, i.children)),
          (t.flags |= 0x8001000),
          t);
    }
    function tl(e, t, n) {
      e.lanes |= t;
      var r = e.alternate;
      (r !== null && (r.lanes |= t), _a(e.return, t, n));
    }
    function nl(e) {
      for (var t = null; e !== null;) {
        var n = e.alternate;
        (n !== null && Ro(n) === null && (t = e), (e = e.sibling));
      }
      return t;
    }
    function rl(e, t, n, r, i, a) {
      var o = e.memoizedState;
      o === null
        ? (e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: r,
            tail: n,
            tailMode: i,
            treeForkCount: a,
          })
        : ((o.isBackwards = t),
          (o.rendering = null),
          (o.renderingStartTime = 0),
          (o.last = r),
          (o.tail = n),
          (o.tailMode = i),
          (o.treeForkCount = a));
    }
    function il(e) {
      var t = e.child;
      for (e.child = null; t !== null;) {
        var n = t.sibling;
        ((t.sibling = e.child), (e.child = t), (t = n));
      }
    }
    function al(e, t, n) {
      var r = t.pendingProps,
        i = r.revealOrder,
        a = r.tail;
      r = r.children;
      var o = Fo.current;
      if (t.flags & 128) return (Io(t, o), null);
      var s = !!(o & 2);
      if (
        (s ? ((o = (o & 1) | 2), (t.flags |= 128)) : (o &= 1),
        Io(t, o),
        i === `backwards` && e !== null
          ? (il(e), Mc(e, t, r, n), il(e))
          : Mc(e, t, r, n),
        (r = H ? Wi : 0),
        !s && e !== null && e.flags & 128)
      )
        e: for (e = t.child; e !== null;) {
          if (e.tag === 13) e.memoizedState !== null && tl(e, n, t);
          else if (e.tag === 19) tl(e, n, t);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === t) break;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      switch (i) {
        case `backwards`:
          ((n = nl(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null), il(t)),
            rl(t, !0, i, null, a, r));
          break;
        case `unstable_legacy-backwards`:
          for (n = null, i = t.child, t.child = null; i !== null;) {
            if (((e = i.alternate), e !== null && Ro(e) === null)) {
              t.child = i;
              break;
            }
            ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
          }
          rl(t, !0, n, null, a, r);
          break;
        case `together`:
          rl(t, !1, null, null, void 0, r);
          break;
        case `independent`:
          t.memoizedState = null;
          break;
        default:
          ((n = nl(t.child)),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            rl(t, !1, i, n, a, r));
      }
      return t.child;
    }
    function ol(e, t, n) {
      var r = t.pendingProps;
      return (ha(t, t.type, r.value), Mc(e, t, r.children, n), t.child);
    }
    function sl(e, t, n) {
      if (
        (e !== null && (t.dependencies = e.dependencies),
        (od |= t.lanes),
        (n & t.childLanes) === 0)
      ) {
        if (e !== null) {
          if ((ya(e, t, n, !1), (n & t.childLanes) === 0)) return null;
        } else return null;
      }
      if (e !== null && t.child !== e.child) throw Error(s(153));
      if (t.child !== null) {
        for (
          e = t.child, n = Pi(e, e.pendingProps), t.child = n, n.return = t;
          e.sibling !== null;
        )
          ((e = e.sibling),
            (n = n.sibling = Pi(e, e.pendingProps)),
            (n.return = t));
        n.sibling = null;
      }
      return t.child;
    }
    function cl(e, t) {
      return (
        (e.lanes & t) !== 0 || ((e = e.dependencies), !!(e !== null && ba(e)))
      );
    }
    function ll(e, t, n) {
      switch (t.tag) {
        case 3:
          (De(t, t.stateNode.containerInfo),
            ha(t, Oa, e.memoizedState.cache),
            la());
          break;
        case 27:
        case 5:
          I(t);
          break;
        case 4:
          De(t, t.stateNode.containerInfo);
          break;
        case 10:
          ha(t, t.type, t.memoizedProps.value);
          break;
        case 31:
          if (t.memoizedState !== null) return ((t.flags |= 128), jo(t), null);
          break;
        case 13:
          var r = t.memoizedState;
          if (r !== null) {
            if (r.dehydrated !== null) return (Ao(t), (t.flags |= 128), null);
            r = ya(e, t, n, !1);
            var i = t.child.childLanes;
            return r || (n & i) !== 0
              ? Xc(e, t, n)
              : (Ao(t), (e = sl(e, t, n)), e === null ? null : e.sibling);
          }
          Ao(t);
          break;
        case 19:
          if (t.flags & 128) return al(e, t, n);
          if (
            ((i = !!(e.flags & 128)),
            (r = (n & t.childLanes) !== 0),
            r || (ya(e, t, n, !1), (r = (n & t.childLanes) !== 0)),
            i)
          ) {
            if (r) return al(e, t, n);
            t.flags |= 128;
          }
          if (
            ((i = t.memoizedState),
            i !== null &&
              ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
            Io(t, Fo.current),
            r)
          )
            break;
          return null;
        case 22:
          return ((t.lanes = 0), Ic(e, t, n, t.pendingProps));
        case 24:
          ha(t, Oa, e.memoizedState.cache);
      }
      return sl(e, t, n);
    }
    function ul(e, t, n) {
      if (e !== null) {
        if (e.memoizedProps !== t.pendingProps) jc = !0;
        else {
          if (!cl(e, n) && !(t.flags & 128)) return ((jc = !1), ll(e, t, n));
          jc = !!(e.flags & 131072);
        }
      } else ((jc = !1), H && t.flags & 1048576 && Zi(t, Wi, t.index));
      switch (((t.lanes = 0), t.tag)) {
        case 16:
          e: {
            var r = t.pendingProps;
            if (((e = Qa(t.elementType)), (t.type = e), typeof e == `function`))
              Ni(e)
                ? ((r = bc(e, r)), (t.tag = 1), (t = Gc(null, t, e, r, n)))
                : ((t.tag = 0), (t = Uc(null, t, e, r, n)));
            else {
              if (e != null) {
                var i = e.$$typeof;
                if (i === ue) {
                  ((t.tag = 11), (t = Nc(null, t, e, r, n)));
                  break e;
                }
                if (i === D) {
                  ((t.tag = 14), (t = Pc(null, t, e, r, n)));
                  break e;
                }
                if (i === le) {
                  ((t.tag = 10), (t.type = e), (t = ol(null, t, n)));
                  break e;
                }
              }
              throw ((t = M(e) || e), Error(s(306, t, ``)));
            }
          }
          return t;
        case 0:
          return Uc(e, t, t.type, t.pendingProps, n);
        case 1:
          return ((r = t.type), (i = bc(r, t.pendingProps)), Gc(e, t, r, i, n));
        case 3:
          e: {
            if ((De(t, t.stateNode.containerInfo), e === null))
              throw Error(s(387));
            r = t.pendingProps;
            var a = t.memoizedState;
            ((i = a.element), po(e, t), bo(t, r, null, n));
            var o = t.memoizedState;
            if (
              ((r = o.cache),
              ha(t, Oa, r),
              r !== a.cache && va(t, [Oa], n, !0),
              yo(),
              (r = o.element),
              a.isDehydrated)
            ) {
              if (
                ((a = { element: r, isDehydrated: !1, cache: o.cache }),
                (t.updateQueue.baseState = a),
                (t.memoizedState = a),
                t.flags & 256)
              ) {
                t = Kc(e, t, r, n);
                break e;
              }
              if (r !== i) {
                ((i = Hi(Error(s(424)), t)), da(i), (t = Kc(e, t, r, n)));
                break e;
              }
              for (
                e = t.stateNode.containerInfo,
                  e =
                    e.nodeType === 9
                      ? e.body
                      : e.nodeName === `HTML`
                        ? e.ownerDocument.body
                        : e,
                  na = lm(e.firstChild),
                  ta = t,
                  H = !0,
                  ra = null,
                  ia = !0,
                  n = lo(t, null, r, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 0x8001000), (n = n.sibling));
            } else {
              if ((la(), r === i)) {
                t = sl(e, t, n);
                break e;
              }
              Mc(e, t, r, n);
            }
            t = t.child;
          }
          return t;
        case 26:
          return (
            Hc(e, t),
            e === null
              ? (n = Nm(t.type, null, t.pendingProps, null))
                ? (t.memoizedState = n)
                : H || (t.stateNode = fp(t.type, t.pendingProps, Te.current, t))
              : (t.memoizedState = Nm(
                  t.type,
                  e.memoizedProps,
                  t.pendingProps,
                  e.memoizedState,
                )),
            null
          );
        case 27:
          return (
            I(t),
            e === null &&
              H &&
              ((r = t.stateNode = hm(t.type, t.pendingProps, Te.current)),
              (ta = t),
              (ia = !0),
              (i = na),
              Sp(t.type) ? ((um = i), (na = lm(r.firstChild))) : (na = i)),
            Mc(e, t, t.pendingProps.children, n),
            Hc(e, t),
            e === null && (t.flags |= 4194304),
            t.child
          );
        case 5:
          return (
            e === null &&
              H &&
              ((i = r = na) &&
                ((r = rm(r, t.type, t.pendingProps, ia)),
                r === null
                  ? (i = !1)
                  : ((t.stateNode = r),
                    (ta = t),
                    (na = lm(r.firstChild)),
                    (ia = !1),
                    (i = !0))),
              i || U(t)),
            I(t),
            (i = t.type),
            (a = t.pendingProps),
            (o = e === null ? null : e.memoizedProps),
            (r = a.children),
            pp(i, a) ? (r = null) : o !== null && pp(i, o) && (t.flags |= 32),
            t.memoizedState !== null &&
              ((i = Xo(e, t, $o, null, null, n)), (sh._currentValue = i)),
            Hc(e, t),
            Mc(e, t, r, n),
            t.child
          );
        case 6:
          return (
            e === null &&
              H &&
              ((e = n = na) &&
                ((n = im(n, t.pendingProps, ia)),
                n === null
                  ? (e = !1)
                  : ((t.stateNode = n), (ta = t), (na = null), (e = !0))),
              e || U(t)),
            null
          );
        case 13:
          return Xc(e, t, n);
        case 4:
          return (
            De(t, t.stateNode.containerInfo),
            (r = t.pendingProps),
            e === null ? (t.child = co(t, null, r, n)) : Mc(e, t, r, n),
            t.child
          );
        case 11:
          return Nc(e, t, t.type, t.pendingProps, n);
        case 7:
          return ((r = t.pendingProps), Hc(e, t), Mc(e, t, r, n), t.child);
        case 8:
        case 12:
          return (Mc(e, t, t.pendingProps.children, n), t.child);
        case 10:
          return ol(e, t, n);
        case 9:
          return (
            (i = t.type._context),
            (r = t.pendingProps.children),
            xa(t),
            (i = Sa(i)),
            (r = r(i)),
            (t.flags |= 1),
            Mc(e, t, r, n),
            t.child
          );
        case 14:
          return Pc(e, t, t.type, t.pendingProps, n);
        case 15:
          return Fc(e, t, t.type, t.pendingProps, n);
        case 19:
          return al(e, t, n);
        case 31:
          return Vc(e, t, n);
        case 22:
          return Ic(e, t, n, t.pendingProps);
        case 24:
          return (
            xa(t),
            (r = Sa(Oa)),
            e === null
              ? ((i = Ua()),
                i === null &&
                  ((i = $u),
                  (a = ka()),
                  (i.pooledCache = a),
                  a.refCount++,
                  a !== null && (i.pooledCacheLanes |= n),
                  (i = a)),
                (t.memoizedState = { parent: r, cache: i }),
                fo(t),
                ha(t, Oa, i))
              : ((e.lanes & n) !== 0 && (po(e, t), bo(t, null, null, n), yo()),
                (i = e.memoizedState),
                (a = t.memoizedState),
                i.parent === r
                  ? ((r = a.cache),
                    ha(t, Oa, r),
                    r !== i.cache && va(t, [Oa], n, !0))
                  : ((i = { parent: r, cache: r }),
                    (t.memoizedState = i),
                    t.lanes === 0 &&
                      (t.memoizedState = t.updateQueue.baseState = i),
                    ha(t, Oa, r))),
            Mc(e, t, t.pendingProps.children, n),
            t.child
          );
        case 30:
          return (
            t.stateNode === null &&
              (t.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (r = t.pendingProps),
            r.name != null && r.name !== `auto`
              ? (t.flags |= e === null ? 18882560 : 18874368)
              : H && Qi(t),
            e !== null && e.memoizedProps.name !== r.name
              ? (t.flags |= 4194816)
              : Hc(e, t),
            Mc(e, t, r.children, n),
            t.child
          );
        case 29:
          throw t.pendingProps;
      }
      throw Error(s(156, t.tag));
    }
    function dl(e) {
      e.flags |= 4;
    }
    function fl(e, t, n, r, i) {
      var a;
      if (
        ((a = !!(e.mode & 32)) &&
          (a =
            n === null
              ? Jm(t, r)
              : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)),
        a)
      ) {
        if (((e.flags |= 16777216), (i & 335544128) === i)) {
          if (e.stateNode.complete) e.flags |= 8192;
          else if (Ud()) e.flags |= 8192;
          else throw (($a = Ya), qa);
        }
      } else e.flags &= -16777217;
    }
    function pl(e, t) {
      if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
      else if (((e.flags |= 16777216), !Ym(t))) {
        if (Ud()) e.flags |= 8192;
        else throw (($a = Ya), qa);
      }
    }
    function ml(e, t) {
      (t !== null && (e.flags |= 4),
        e.flags & 16384 &&
          ((t = e.tag === 22 ? 536870912 : ft()), (e.lanes |= t), (ud |= t)));
    }
    function hl(e, t) {
      if (!H)
        switch (e.tailMode) {
          case `visible`:
            break;
          case `collapsed`:
            for (var n = e.tail, r = null; n !== null;)
              (n.alternate !== null && (r = n), (n = n.sibling));
            r === null
              ? t || e.tail === null
                ? (e.tail = null)
                : (e.tail.sibling = null)
              : (r.sibling = null);
            break;
          default:
            for (t = e.tail, n = null; t !== null;)
              (t.alternate !== null && (n = t), (t = t.sibling));
            n === null ? (e.tail = null) : (n.sibling = null);
        }
    }
    function gl(e) {
      var t = e.alternate !== null && e.alternate.child === e.child,
        n = 0,
        r = 0;
      if (t)
        for (var i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags & 0x47f00000),
            (r |= i.flags & 0x47f00000),
            (i.return = e),
            (i = i.sibling));
      else
        for (i = e.child; i !== null;)
          ((n |= i.lanes | i.childLanes),
            (r |= i.subtreeFlags),
            (r |= i.flags),
            (i.return = e),
            (i = i.sibling));
      return ((e.subtreeFlags |= r), (e.childLanes = n), t);
    }
    function _l(e, t, n) {
      var r = t.pendingProps;
      switch (($i(t), t.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
        case 1:
          return (gl(t), null);
        case 3:
          return (
            (n = t.stateNode),
            (r = null),
            e !== null && (r = e.memoizedState.cache),
            t.memoizedState.cache !== r && (t.flags |= 2048),
            ga(Oa),
            Oe(),
            n.pendingContext &&
              ((n.context = n.pendingContext), (n.pendingContext = null)),
            (e === null || e.child === null) &&
              (ca(t)
                ? dl(t)
                : e === null ||
                  (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                  ((t.flags |= 1024), ua())),
            gl(t),
            null
          );
        case 26:
          var i = t.type,
            a = t.memoizedState;
          return (
            e === null
              ? (dl(t),
                a === null ? (gl(t), fl(t, i, null, r, n)) : (gl(t), pl(t, a)))
              : a
                ? a === e.memoizedState
                  ? (gl(t), (t.flags &= -16777217))
                  : (dl(t), gl(t), pl(t, a))
                : ((e = e.memoizedProps),
                  e !== r && dl(t),
                  gl(t),
                  fl(t, i, e, r, n)),
            null
          );
        case 27:
          if (
            (ke(t),
            (n = Te.current),
            (i = t.type),
            e !== null && t.stateNode != null)
          )
            e.memoizedProps !== r && dl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(s(166));
              return (gl(t), (t.subtreeFlags &= -33554433), null);
            }
            ((e = Ce.current),
              ca(t) ? oa(t, e) : ((e = hm(i, r, n)), (t.stateNode = e), dl(t)));
          }
          return (gl(t), (t.subtreeFlags &= -33554433), null);
        case 5:
          if ((ke(t), (i = t.type), e !== null && t.stateNode != null))
            e.memoizedProps !== r && dl(t);
          else {
            if (!r) {
              if (t.stateNode === null) throw Error(s(166));
              return (gl(t), (t.subtreeFlags &= -33554433), null);
            }
            if (((a = Ce.current), ca(t))) oa(t, a);
            else {
              var o = lp(Te.current);
              switch (a) {
                case 1:
                  a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
                  break;
                case 2:
                  a = o.createElementNS(
                    `http://www.w3.org/1998/Math/MathML`,
                    i,
                  );
                  break;
                default:
                  switch (i) {
                    case `svg`:
                      a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
                      break;
                    case `math`:
                      a = o.createElementNS(
                        `http://www.w3.org/1998/Math/MathML`,
                        i,
                      );
                      break;
                    case `script`:
                      ((a = o.createElement(`div`)),
                        (a.innerHTML = `<script><\/script>`),
                        (a = a.removeChild(a.firstChild)));
                      break;
                    case `select`:
                      ((a =
                        typeof r.is == `string`
                          ? o.createElement(`select`, { is: r.is })
                          : o.createElement(`select`)),
                        r.multiple
                          ? (a.multiple = !0)
                          : r.size && (a.size = r.size));
                      break;
                    default:
                      a =
                        typeof r.is == `string`
                          ? o.createElement(i, { is: r.is })
                          : o.createElement(i);
                  }
              }
              ((a[wt] = t), (a[Tt] = r));
              e: for (o = t.child; o !== null;) {
                if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
                else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                  ((o.child.return = o), (o = o.child));
                  continue;
                }
                if (o === t) break;
                for (; o.sibling === null;) {
                  if (o.return === null || o.return === t) break e;
                  o = o.return;
                }
                ((o.sibling.return = o.return), (o = o.sibling));
              }
              switch (((t.stateNode = a), np(a, i, r), i)) {
                case `button`:
                case `input`:
                case `select`:
                case `textarea`:
                  r = !!r.autoFocus;
                  break;
                case `img`:
                  r = !0;
                  break;
                default:
                  r = !1;
              }
              r && dl(t);
            }
          }
          return (
            gl(t),
            (t.subtreeFlags &= -33554433),
            fl(
              t,
              t.type,
              e === null ? null : e.memoizedProps,
              t.pendingProps,
              n,
            ),
            null
          );
        case 6:
          if (e && t.stateNode != null) e.memoizedProps !== r && dl(t);
          else {
            if (typeof r != `string` && t.stateNode === null)
              throw Error(s(166));
            if (((e = Te.current), ca(t))) {
              if (
                ((e = t.stateNode),
                (n = t.memoizedProps),
                (r = null),
                (i = ta),
                i !== null)
              )
                switch (i.tag) {
                  case 27:
                  case 5:
                    r = i.memoizedProps;
                }
              ((e[wt] = t),
                (e = !!(
                  e.nodeValue === n ||
                  (r !== null && !0 === r.suppressHydrationWarning) ||
                  ep(e.nodeValue, n)
                )),
                e || U(t, !0));
            } else
              ((e = lp(e).createTextNode(r)), (e[wt] = t), (t.stateNode = e));
          }
          return (gl(t), null);
        case 31:
          if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
            if (((r = ca(t)), n !== null)) {
              if (e === null) {
                if (!r) throw Error(s(318));
                if (
                  ((e = t.memoizedState),
                  (e = e === null ? null : e.dehydrated),
                  !e)
                )
                  throw Error(s(557));
                e[wt] = t;
              } else
                (la(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (gl(t), (e = !1));
            } else
              ((n = ua()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = n),
                (e = !0));
            if (!e) return t.flags & 256 ? (Po(t), t) : (Po(t), null);
            if (t.flags & 128) throw Error(s(558));
          }
          return (gl(t), null);
        case 13:
          if (
            ((r = t.memoizedState),
            e === null ||
              (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
          ) {
            if (((i = ca(t)), r !== null && r.dehydrated !== null)) {
              if (e === null) {
                if (!i) throw Error(s(318));
                if (
                  ((i = t.memoizedState),
                  (i = i === null ? null : i.dehydrated),
                  !i)
                )
                  throw Error(s(317));
                i[wt] = t;
              } else
                (la(),
                  !(t.flags & 128) && (t.memoizedState = null),
                  (t.flags |= 4));
              (gl(t), (i = !1));
            } else
              ((i = ua()),
                e !== null &&
                  e.memoizedState !== null &&
                  (e.memoizedState.hydrationErrors = i),
                (i = !0));
            if (!i) return t.flags & 256 ? (Po(t), t) : (Po(t), null);
          }
          return (
            Po(t),
            t.flags & 128
              ? ((t.lanes = n), t)
              : ((n = r !== null),
                (e = e !== null && e.memoizedState !== null),
                n &&
                  ((r = t.child),
                  (i = null),
                  r.alternate !== null &&
                    r.alternate.memoizedState !== null &&
                    r.alternate.memoizedState.cachePool !== null &&
                    (i = r.alternate.memoizedState.cachePool.pool),
                  (a = null),
                  r.memoizedState !== null &&
                    r.memoizedState.cachePool !== null &&
                    (a = r.memoizedState.cachePool.pool),
                  a !== i && (r.flags |= 2048)),
                n !== e && n && (t.child.flags |= 8192),
                ml(t, t.updateQueue),
                gl(t),
                null)
          );
        case 4:
          return (
            Oe(),
            e === null && Wf(t.stateNode.containerInfo),
            (t.flags |= 67108864),
            gl(t),
            null
          );
        case 10:
          return (ga(t.type), gl(t), null);
        case 19:
          if ((Lo(t), (r = t.memoizedState), r === null)) return (gl(t), null);
          if (((i = !!(t.flags & 128)), (a = r.rendering), a === null)) {
            if (i) hl(r, !1);
            else {
              if (ad !== 0 || (e !== null && e.flags & 128))
                for (e = t.child; e !== null;) {
                  if (((a = Ro(e)), a !== null)) {
                    for (
                      t.flags |= 128,
                        hl(r, !1),
                        e = a.updateQueue,
                        t.updateQueue = e,
                        ml(t, e),
                        t.subtreeFlags = 0,
                        e = n,
                        n = t.child;
                      n !== null;
                    )
                      (Fi(n, e), (n = n.sibling));
                    return (
                      Io(t, (Fo.current & 1) | 2),
                      H && Xi(t, r.treeForkCount),
                      t.child
                    );
                  }
                  e = e.sibling;
                }
              r.tail !== null &&
                He() > gd &&
                ((t.flags |= 128), (i = !0), hl(r, !1), (t.lanes = 4194304));
            }
          } else {
            if (!i) {
              if (((e = Ro(a)), e !== null)) {
                if (
                  ((t.flags |= 128),
                  (i = !0),
                  (e = e.updateQueue),
                  (t.updateQueue = e),
                  ml(t, e),
                  hl(r, !0),
                  r.tail === null &&
                    r.tailMode !== `collapsed` &&
                    r.tailMode !== `visible` &&
                    !a.alternate &&
                    !H)
                )
                  return (gl(t), null);
              } else
                2 * He() - r.renderingStartTime > gd &&
                  n !== 536870912 &&
                  ((t.flags |= 128), (i = !0), hl(r, !1), (t.lanes = 4194304));
            }
            r.isBackwards
              ? ((a.sibling = t.child), (t.child = a))
              : ((e = r.last),
                e === null ? (t.child = a) : (e.sibling = a),
                (r.last = a));
          }
          if (r.tail !== null) {
            e = r.tail;
            e: {
              for (n = e; n !== null;) {
                if (n.alternate !== null) {
                  n = !1;
                  break e;
                }
                n = n.sibling;
              }
              n = !0;
            }
            return (
              (r.rendering = e),
              (r.tail = e.sibling),
              (r.renderingStartTime = He()),
              (e.sibling = null),
              (a = Fo.current),
              (a = i ? (a & 1) | 2 : a & 1),
              r.tailMode === `visible` || r.tailMode === `collapsed` || !n || H
                ? Io(t, a)
                : ((n = a), F(Oo, t), F(Fo, n), ko === null && (ko = t)),
              H && Xi(t, r.treeForkCount),
              e
            );
          }
          return (gl(t), null);
        case 22:
        case 23:
          return (
            Po(t),
            Do(),
            (r = t.memoizedState !== null),
            e === null
              ? r && (t.flags |= 8192)
              : (e.memoizedState !== null) !== r && (t.flags |= 8192),
            r
              ? n & 536870912 &&
                !(t.flags & 128) &&
                (gl(t), t.subtreeFlags & 6 && (t.flags |= 8192))
              : gl(t),
            (n = t.updateQueue),
            n !== null && ml(t, n.retryQueue),
            (n = null),
            e !== null &&
              e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (n = e.memoizedState.cachePool.pool),
            (r = null),
            t.memoizedState !== null &&
              t.memoizedState.cachePool !== null &&
              (r = t.memoizedState.cachePool.pool),
            r !== n && (t.flags |= 2048),
            e !== null && Se(Ha),
            null
          );
        case 24:
          return (
            (n = null),
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            ga(Oa),
            gl(t),
            null
          );
        case 25:
          return null;
        case 30:
          return ((t.flags |= 33554432), gl(t), null);
      }
      throw Error(s(156, t.tag));
    }
    function vl(e, t) {
      switch (($i(t), t.tag)) {
        case 1:
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 3:
          return (
            ga(Oa),
            Oe(),
            (e = t.flags),
            e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 26:
        case 27:
        case 5:
          return (ke(t), null);
        case 31:
          if (t.memoizedState !== null) {
            if ((Po(t), t.alternate === null)) throw Error(s(340));
            la();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 13:
          if (
            (Po(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
          ) {
            if (t.alternate === null) throw Error(s(340));
            la();
          }
          return (
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 19:
          return (
            Lo(t),
            (e = t.flags),
            e & 65536
              ? ((t.flags = (e & -65537) | 128),
                (e = t.memoizedState),
                e !== null && ((e.rendering = null), (e.tail = null)),
                (t.flags |= 4),
                t)
              : null
          );
        case 4:
          return (Oe(), null);
        case 10:
          return (ga(t.type), null);
        case 22:
        case 23:
          return (
            Po(t),
            Do(),
            e !== null && Se(Ha),
            (e = t.flags),
            e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
          );
        case 24:
          return (ga(Oa), null);
        default:
          return null;
      }
    }
    function yl(e, t) {
      switch (($i(t), t.tag)) {
        case 3:
          (ga(Oa), Oe());
          break;
        case 26:
        case 27:
        case 5:
          ke(t);
          break;
        case 4:
          Oe();
          break;
        case 31:
          t.memoizedState !== null && Po(t);
          break;
        case 13:
          Po(t);
          break;
        case 19:
          Lo(t);
          break;
        case 10:
          ga(t.type);
          break;
        case 22:
        case 23:
          (Po(t), Do(), e !== null && Se(Ha));
          break;
        case 24:
          ga(Oa);
      }
    }
    function bl(e, t) {
      try {
        var n = t.updateQueue,
          r = n === null ? null : n.lastEffect;
        if (r !== null) {
          var i = r.next;
          n = i;
          do {
            if ((n.tag & e) === e) {
              r = void 0;
              var a = n.create,
                o = n.inst;
              ((r = a()), (o.destroy = r));
            }
            n = n.next;
          } while (n !== i);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function xl(e, t, n) {
      try {
        var r = t.updateQueue,
          i = r === null ? null : r.lastEffect;
        if (i !== null) {
          var a = i.next;
          r = a;
          do {
            if ((r.tag & e) === e) {
              var o = r.inst,
                s = o.destroy;
              if (s !== void 0) {
                ((o.destroy = void 0), (i = t));
                var c = n,
                  l = s;
                try {
                  l();
                } catch (e) {
                  Z(i, c, e);
                }
              }
            }
            r = r.next;
          } while (r !== a);
        }
      } catch (e) {
        Z(t, t.return, e);
      }
    }
    function Sl(e) {
      var t = e.updateQueue;
      if (t !== null) {
        var n = e.stateNode;
        try {
          So(t, n);
        } catch (t) {
          Z(e, e.return, t);
        }
      }
    }
    function Cl(e, t, n) {
      ((n.props = bc(e.type, e.memoizedProps)), (n.state = e.memoizedState));
      try {
        n.componentWillUnmount();
      } catch (n) {
        Z(e, t, n);
      }
    }
    function wl(e, t) {
      try {
        var n = e.ref;
        if (n !== null) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              var r = e.stateNode;
              break;
            case 30:
              var i = e.stateNode,
                a = _i(e.memoizedProps, i);
              ((i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)),
                (r = i.ref));
              break;
            case 7:
              if (e.stateNode === null) {
                var o = new Fp(e);
                (h(e.child, !1, Qp, o, void 0, void 0), (e.stateNode = o));
              }
              r = e.stateNode;
              break;
            default:
              r = e.stateNode;
          }
          typeof n == `function` ? (e.refCleanup = n(r)) : (n.current = r);
        }
      } catch (n) {
        Z(e, t, n);
      }
    }
    function Tl(e, t) {
      var n = e.ref,
        r = e.refCleanup;
      if (n !== null) {
        if (typeof r == `function`)
          try {
            r();
          } catch (n) {
            Z(e, t, n);
          } finally {
            ((e.refCleanup = null),
              (e = e.alternate),
              e != null && (e.refCleanup = null));
          }
        else if (typeof n == `function`)
          try {
            n(null);
          } catch (n) {
            Z(e, t, n);
          }
        else n.current = null;
      }
    }
    function El(e, t) {
      if (
        (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
        e.alternate === null &&
        t !== null
      )
        for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
    }
    function Dl(e) {
      for (
        var t = e.return;
        t !== null && (Al(t) && em(e.stateNode, t.stateNode), !kl(t));
      )
        t = t.return;
    }
    function Ol(e) {
      for (
        var t = e.return;
        t !== null && (Al(t) && tm(e.stateNode, t.stateNode), !kl(t));
      )
        t = t.return;
    }
    function kl(e) {
      return e.tag === 5 || e.tag === 3 || e.tag === 27;
    }
    function Al(e) {
      return e && e.tag === 7 && e.stateNode !== null;
    }
    function jl(e) {
      var t = e.type,
        n = e.memoizedProps,
        r = e.stateNode;
      try {
        switch (t) {
          case `button`:
          case `input`:
          case `select`:
          case `textarea`:
            n.autoFocus && r.focus();
            break;
          case `img`:
            n.src ? (r.src = n.src) : n.srcSet && (r.srcset = n.srcSet);
        }
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Ml(e, t, n) {
      try {
        var r = e.stateNode;
        (ip(r, e.type, n, t), (r[Tt] = t));
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    function Nl(e) {
      return (
        e.tag === 5 ||
        e.tag === 3 ||
        e.tag === 26 ||
        (e.tag === 27 && Sp(e.type)) ||
        e.tag === 4
      );
    }
    function Pl(e) {
      e: for (;;) {
        for (; e.sibling === null;) {
          if (e.return === null || Nl(e.return)) return null;
          e = e.return;
        }
        for (
          e.sibling.return = e.return, e = e.sibling;
          e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
        ) {
          if (
            (e.tag === 27 && Sp(e.type)) ||
            e.flags & 2 ||
            e.child === null ||
            e.tag === 4
          )
            continue e;
          ((e.child.return = e), (e = e.child));
        }
        if (!(e.flags & 2)) return e.stateNode;
      }
    }
    function Fl(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        ((i = e.stateNode),
          t
            ? (n.nodeType === 9
                ? n.body
                : n.nodeName === `HTML`
                  ? n.ownerDocument.body
                  : n
              ).insertBefore(i, t)
            : ((t =
                n.nodeType === 9
                  ? n.body
                  : n.nodeName === `HTML`
                    ? n.ownerDocument.body
                    : n),
              t.appendChild(i),
              (n = n._reactRootContainer),
              n != null || t.onclick !== null || (t.onclick = vn)),
          El(e, r),
          (L = !0));
      else if (
        i !== 4 &&
        (i === 27 &&
          (El(e, r), (r = null), Sp(e.type) && ((n = e.stateNode), (t = null))),
        (e = e.child),
        e !== null)
      )
        for (Fl(e, t, n, r), e = e.sibling; e !== null;)
          (Fl(e, t, n, r), (e = e.sibling));
    }
    function Il(e, t, n, r) {
      var i = e.tag;
      if (i === 5 || i === 6)
        ((i = e.stateNode),
          t ? n.insertBefore(i, t) : n.appendChild(i),
          El(e, r),
          (L = !0));
      else if (
        i !== 4 &&
        (i === 27 && (El(e, r), (r = null), Sp(e.type) && (n = e.stateNode)),
        (e = e.child),
        e !== null)
      )
        for (Il(e, t, n, r), e = e.sibling; e !== null;)
          (Il(e, t, n, r), (e = e.sibling));
    }
    function Ll(e) {
      var t = e.stateNode,
        n = e.memoizedProps;
      try {
        for (var r = e.type, i = t.attributes; i.length;)
          t.removeAttributeNode(i[0]);
        (np(t, r, n), (t[wt] = e), (t[Tt] = n));
      } catch (t) {
        Z(e, e.return, t);
      }
    }
    var Rl = !1,
      zl = null;
    function Bl(e) {
      (e.tag === 30 || e.subtreeFlags & 33554432) && (Rl = !0);
    }
    var Vl = null;
    function Hl() {
      var e = Vl;
      return ((Vl = null), e);
    }
    var Ul = 0;
    function Wl(e, t, n, r, i) {
      return ((Ul = 0), Gl(e.child, t, n, r, i));
    }
    function Gl(e, t, n, r, i) {
      for (var a = !1; e !== null;) {
        if (e.tag === 5) {
          var o = e.stateNode;
          if (r !== null) {
            var s = Op(o);
            (r.push(s), s.view && (a = !0));
          } else a || (Op(o).view && (a = !0));
          ((Rl = !0), Tp(o, Ul === 0 ? t : t + `_` + Ul, n), Ul++);
        } else
          (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && i) ||
            (Gl(e.child, t, n, r, i) && (a = !0));
        e = e.sibling;
      }
      return a;
    }
    function Kl(e, t) {
      for (; e !== null;)
        (e.tag === 5
          ? Ep(e.stateNode, e.memoizedProps)
          : (e.tag === 22 && e.memoizedState !== null) ||
            (e.tag === 30 && t) ||
            Kl(e.child, t),
          (e = e.sibling));
    }
    function ql(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null;) {
          if (
            (e.tag !== 22 || e.memoizedState === null) &&
            (ql(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)
          ) {
            var t = e.memoizedProps;
            if (t.name == null || t.name === `auto`) throw Error(s(544));
            var n = t.name;
            ((t = yi(t.default, t.share)),
              t !== `none` && (Wl(e, n, t, null, !1) || Kl(e.child, !1)));
          }
          e = e.sibling;
        }
    }
    function Jl(e, t) {
      if (e.tag === 30) {
        var n = e.stateNode,
          r = e.memoizedProps,
          i = _i(r, n),
          a = yi(r.default, n.paired ? r.share : r.enter);
        a === `none`
          ? ql(e)
          : Wl(e, i, a, null, !1)
            ? (ql(e), n.paired || t || Nd(e, r.onEnter))
            : Kl(e.child, !1);
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null;) (Jl(e, t), (e = e.sibling));
      else ql(e);
    }
    function Yl(e) {
      if (zl !== null && zl.size !== 0) {
        var t = zl;
        if (e.subtreeFlags & 18874368)
          for (e = e.child; e !== null;) {
            if (e.tag !== 22 || e.memoizedState === null) {
              if (e.tag === 30 && e.flags & 18874368) {
                var n = e.memoizedProps,
                  r = n.name;
                if (r != null && r !== `auto`) {
                  var i = t.get(r);
                  if (i !== void 0) {
                    var a = yi(n.default, n.share);
                    if (
                      (a !== `none` &&
                        (Wl(e, r, a, null, !1)
                          ? ((a = e.stateNode),
                            (i.paired = a),
                            (a.paired = i),
                            Nd(e, n.onShare))
                          : Kl(e.child, !1)),
                      t.delete(r),
                      t.size === 0)
                    )
                      break;
                  }
                }
              }
              Yl(e);
            }
            e = e.sibling;
          }
      }
    }
    function Xl(e) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          n = _i(t, e.stateNode),
          r = zl === null ? void 0 : zl.get(n),
          i = yi(t.default, r === void 0 ? t.exit : t.share);
        (i !== `none` &&
          (Wl(e, n, i, null, !1)
            ? r === void 0
              ? Nd(e, t.onExit)
              : ((i = e.stateNode),
                (r.paired = i),
                (i.paired = r),
                zl.delete(n),
                Nd(e, t.onShare))
            : Kl(e.child, !1)),
          zl !== null && Yl(e));
      } else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null;) (Xl(e), (e = e.sibling));
      else zl !== null && Yl(e);
    }
    function Zl(e) {
      for (e = e.child; e !== null;) {
        if (e.tag === 30) {
          var t = e.memoizedProps,
            n = _i(t, e.stateNode);
          ((t = yi(t.default, t.update)),
            (e.flags &= -5),
            t !== `none` && Wl(e, n, t, (e.memoizedState = []), !1));
        } else e.subtreeFlags & 33554432 && Zl(e);
        e = e.sibling;
      }
    }
    function Ql(e) {
      if (e.subtreeFlags & 18874368)
        for (e = e.child; e !== null;) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && e.flags & 18874368) {
              var t = e.stateNode;
              t.paired !== null && ((t.paired = null), Kl(e.child, !1));
            }
            Ql(e);
          }
          e = e.sibling;
        }
    }
    function $l(e) {
      if (e.tag === 30) ((e.stateNode.paired = null), Kl(e.child, !1), Ql(e));
      else if (e.subtreeFlags & 33554432)
        for (e = e.child; e !== null;) ($l(e), (e = e.sibling));
      else Ql(e);
    }
    function eu(e) {
      for (e = e.child; e !== null;)
        (e.tag === 30 ? Kl(e.child, !1) : e.subtreeFlags & 33554432 && eu(e),
          (e = e.sibling));
    }
    function tu(e, t, n, r, i, a, o) {
      for (var s = !1; t !== null;) {
        if (t.tag === 5) {
          var c = t.stateNode;
          if (a !== null && Ul < a.length) {
            var l = a[Ul],
              u = Op(c);
            (l.view || u.view) && (s = !0);
            var d;
            if ((d = !(e.flags & 4))) {
              if (u.clip) d = !0;
              else {
                d = l.rect;
                var f = u.rect;
                d =
                  d.y !== f.y ||
                  d.x !== f.x ||
                  d.height !== f.height ||
                  d.width !== f.width;
              }
            }
            (d && (e.flags |= 4),
              u.abs
                ? (u = !l.abs)
                : ((l = l.rect),
                  (u = u.rect),
                  (u = l.height !== u.height || l.width !== u.width)),
              u && (e.flags |= 32));
          } else e.flags |= 32;
          (e.flags & 4 && Tp(c, Ul === 0 ? n : n + `_` + Ul, i),
            (s && e.flags & 4) ||
              (Vl === null && (Vl = []),
              Vl.push(c, Ul === 0 ? r : r + `_` + Ul, t.memoizedProps)),
            Ul++);
        } else
          (t.tag !== 22 || t.memoizedState === null) &&
            (t.tag === 30 && o
              ? (e.flags |= t.flags & 32)
              : tu(e, t.child, n, r, i, a, o) && (s = !0));
        t = t.sibling;
      }
      return s;
    }
    function nu(e, t) {
      for (e = e.child; e !== null;) {
        if (e.tag === 30) {
          var n = e.memoizedProps,
            r = e.stateNode,
            i = _i(n, r),
            a = yi(n.default, n.update);
          if (t) {
            r = r.clones;
            var o = r === null ? null : r.map(kp);
          } else ((o = e.memoizedState), (e.memoizedState = null));
          r = e;
          var s = e.child;
          ((Ul = 0),
            (i = tu(r, s, i, i, a, o, !1)),
            e.flags & 4 && i && (t || Nd(e, n.onUpdate)));
        } else e.subtreeFlags & 33554432 && nu(e, t);
        e = e.sibling;
      }
    }
    var ru = !1,
      K = !1,
      iu = !1,
      au = !1,
      ou = typeof WeakSet == `function` ? WeakSet : Set,
      su = null,
      cu = !1,
      lu = !1,
      uu = !1,
      du = !1;
    function fu(e, t, n) {
      if (((e = e.containerInfo), (sp = gh), (e = qr(e)), Jr(e))) {
        if (`selectionStart` in e)
          var r = { start: e.selectionStart, end: e.selectionEnd };
        else
          e: {
            r = ((r = e.ownerDocument) && r.defaultView) || window;
            var i = r.getSelection && r.getSelection();
            if (i && i.rangeCount !== 0) {
              r = i.anchorNode;
              var a = i.anchorOffset,
                o = i.focusNode;
              i = i.focusOffset;
              try {
                (r.nodeType, o.nodeType);
              } catch {
                r = null;
                break e;
              }
              var s = 0,
                c = -1,
                l = -1,
                u = 0,
                d = 0,
                f = e,
                p = null;
              t: for (;;) {
                for (
                  var m;
                  f !== r || (a !== 0 && f.nodeType !== 3) || (c = s + a),
                    f !== o || (i !== 0 && f.nodeType !== 3) || (l = s + i),
                    f.nodeType === 3 && (s += f.nodeValue.length),
                    (m = f.firstChild) !== null;
                )
                  ((p = f), (f = m));
                for (;;) {
                  if (f === e) break t;
                  if (
                    (p === r && ++u === a && (c = s),
                    p === o && ++d === i && (l = s),
                    (m = f.nextSibling) !== null)
                  )
                    break;
                  ((f = p), (p = f.parentNode));
                }
                f = m;
              }
              r = c === -1 || l === -1 ? null : { start: c, end: l };
            } else r = null;
          }
        r = r || { start: 0, end: 0 };
      } else r = null;
      for (
        cp = { focusedElem: e, selectionRange: r },
          gh = !1,
          n = (n & 335544064) === n,
          su = t,
          t = n ? 9270 : 1024;
        su !== null;
      ) {
        if (((e = su), n && ((r = e.deletions), r !== null)))
          for (a = 0; a < r.length; a++) n && Xl(r[a]);
        if (e.alternate === null && e.flags & 2) (n && Bl(e), pu(n));
        else {
          if (e.tag === 22) {
            if (((r = e.alternate), e.memoizedState !== null)) {
              (r !== null && r.memoizedState === null && n && Xl(r), pu(n));
              continue;
            }
            if (r !== null && r.memoizedState !== null) {
              (n && Bl(e), pu(n));
              continue;
            }
          }
          ((r = e.child),
            (e.subtreeFlags & t) !== 0 && r !== null
              ? ((r.return = e), (su = r))
              : (n && Zl(e), pu(n)));
        }
      }
      zl = null;
    }
    function pu(e) {
      for (; su !== null;) {
        var t = su,
          n = e,
          r = t.alternate,
          i = t.flags;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (i & 1024 && r !== null) {
              ((n = void 0), (i = r.memoizedProps), (r = r.memoizedState));
              var a = t.stateNode;
              try {
                var o = bc(t.type, i);
                ((n = a.getSnapshotBeforeUpdate(o, r)),
                  (a.__reactInternalSnapshotBeforeUpdate = n));
              } catch (e) {
                Z(t, t.return, e);
              }
            }
            break;
          case 3:
            if (i & 1024) {
              if (((r = t.stateNode.containerInfo), (n = r.nodeType), n === 9))
                nm(r);
              else if (n === 1)
                switch (r.nodeName) {
                  case `HEAD`:
                  case `HTML`:
                  case `BODY`:
                    nm(r);
                    break;
                  default:
                    r.textContent = ``;
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            n &&
              r !== null &&
              ((n = _i(r.memoizedProps, r.stateNode)),
              (i = t.memoizedProps),
              (i = yi(i.default, i.update)),
              i !== `none` && Wl(r, n, i, (r.memoizedState = []), !0));
            break;
          default:
            if (i & 1024) throw Error(s(163));
        }
        if (((r = t.sibling), r !== null)) {
          ((r.return = t.return), (su = r));
          break;
        }
        su = t.return;
      }
    }
    function mu(e, t, n) {
      var r = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (Pu(e, n), r & 4 && bl(5, n));
          break;
        case 1:
          if ((Pu(e, n), r & 4)) {
            if (((e = n.stateNode), t === null))
              try {
                e.componentDidMount();
              } catch (e) {
                Z(n, n.return, e);
              }
            else {
              var i = bc(n.type, t.memoizedProps);
              t = t.memoizedState;
              try {
                e.componentDidUpdate(
                  i,
                  t,
                  e.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (e) {
                Z(n, n.return, e);
              }
            }
          }
          (r & 64 && Sl(n), r & 512 && wl(n, n.return));
          break;
        case 3:
          if ((Pu(e, n), r & 64 && ((e = n.updateQueue), e !== null))) {
            if (((t = null), n.child !== null))
              switch (n.child.tag) {
                case 27:
                case 5:
                case 1:
                  t = n.child.stateNode;
              }
            try {
              So(e, t);
            } catch (e) {
              Z(n, n.return, e);
            }
          }
          break;
        case 27:
          t === null && r & 4 && Ll(n);
        case 26:
        case 5:
          (Pu(e, n), t === null && r & 4 && jl(n), r & 512 && wl(n, n.return));
          break;
        case 12:
          Pu(e, n);
          break;
        case 31:
          (Pu(e, n), r & 4 && Cu(e, n));
          break;
        case 13:
          (Pu(e, n),
            r & 4 && wu(e, n),
            r & 64 &&
              ((e = n.memoizedState),
              e !== null &&
                ((e = e.dehydrated),
                e !== null && ((n = _f.bind(null, n)), cm(e, n)))));
          break;
        case 22:
          if (((r = n.memoizedState !== null || ru), !r)) {
            var a = (t !== null && t.memoizedState !== null) || K;
            ((t = ru),
              (i = K),
              (ru = r),
              (K = a) && !i
                ? ((r = 2), n.subtreeFlags & 8772 && (r |= 1), Iu(e, n, r))
                : Pu(e, n),
              (ru = t),
              (K = i));
          }
          break;
        case 30:
          (Pu(e, n), r & 512 && wl(n, n.return));
          break;
        case 7:
          r & 512 && wl(n, n.return);
        default:
          Pu(e, n);
      }
    }
    function hu(e, t) {
      for (e = e.child; e !== null;) (gu(e, t), (e = e.sibling));
    }
    function gu(e, t) {
      switch (e.tag) {
        case 5:
        case 26:
          try {
            var n = e.stateNode;
            if (t) {
              var r = n.style;
              typeof r.setProperty == `function`
                ? r.setProperty(`display`, `none`, `important`)
                : (r.display = `none`);
            } else {
              var i = e.stateNode,
                a = e.memoizedProps.style,
                o = a != null && a.hasOwnProperty(`display`) ? a.display : null;
              i.style.display =
                o == null || typeof o == `boolean` ? `` : (`` + o).trim();
            }
          } catch (t) {
            Z(e, e.return, t);
          }
          _u(e, t);
          break;
        case 6:
          try {
            ((e.stateNode.nodeValue = t ? `` : e.memoizedProps), (L = !0));
          } catch (t) {
            Z(e, e.return, t);
          }
          break;
        case 18:
          try {
            var s = e.stateNode;
            t ? wp(s, !0) : wp(e.stateNode, !1);
          } catch (t) {
            Z(e, e.return, t);
          }
          break;
        case 22:
        case 23:
          e.memoizedState === null && hu(e, t);
          break;
        default:
          hu(e, t);
      }
    }
    function _u(e, t) {
      if (e.subtreeFlags & 67108864)
        for (e = e.child; e !== null;) {
          e: {
            var n = e,
              r = t;
            switch (n.tag) {
              case 4:
                gu(n, r);
                break e;
              case 22:
                n.memoizedState === null && _u(n, r);
                break e;
              default:
                _u(n, r);
            }
          }
          e = e.sibling;
        }
    }
    function vu(e) {
      var t = e.alternate;
      (t !== null && ((e.alternate = null), vu(t)),
        (e.child = null),
        (e.deletions = null),
        (e.sibling = null),
        e.tag === 5 && ((t = e.stateNode), t !== null && Nt(t)),
        (e.stateNode = null),
        (e.return = null),
        (e.dependencies = null),
        (e.memoizedProps = null),
        (e.memoizedState = null),
        (e.pendingProps = null),
        (e.stateNode = null),
        (e.updateQueue = null));
    }
    var yu = null,
      bu = !1;
    function xu(e, t, n) {
      for (n = n.child; n !== null;) (Su(e, t, n), (n = n.sibling));
    }
    function Su(e, t, n) {
      if (Qe && typeof Qe.onCommitFiberUnmount == `function`)
        try {
          Qe.onCommitFiberUnmount(Ze, n);
        } catch {}
      switch (n.tag) {
        case 26:
          (K || Tl(n, t),
            xu(e, t, n),
            n.memoizedState
              ? n.memoizedState.count--
              : n.stateNode &&
                !K &&
                ((n = n.stateNode), n.parentNode.removeChild(n)));
          break;
        case 27:
          (K || Tl(n, t), Ol(n));
          var r = yu,
            i = bu;
          (Sp(n.type) && ((yu = n.stateNode), (bu = !1)),
            xu(e, t, n),
            gm(n.stateNode, n.type, n.memoizedProps),
            (yu = r),
            (bu = i));
          break;
        case 5:
          (K || Tl(n, t), Ol(n));
        case 6:
          if (
            (n.tag === 6 && Ol(n),
            (r = yu),
            (i = bu),
            (yu = null),
            xu(e, t, n),
            (yu = r),
            (bu = i),
            yu !== null)
          ) {
            if (bu)
              try {
                ((yu.nodeType === 9
                  ? yu.body
                  : yu.nodeName === `HTML`
                    ? yu.ownerDocument.body
                    : yu
                ).removeChild(n.stateNode),
                  (L = !0));
              } catch (e) {
                Z(n, t, e);
              }
            else
              try {
                (yu.removeChild(n.stateNode), (L = !0));
              } catch (e) {
                Z(n, t, e);
              }
          }
          break;
        case 18:
          yu !== null &&
            (bu
              ? ((e = yu),
                Cp(
                  e.nodeType === 9
                    ? e.body
                    : e.nodeName === `HTML`
                      ? e.ownerDocument.body
                      : e,
                  n.stateNode,
                ),
                Hh(e))
              : Cp(yu, n.stateNode));
          break;
        case 4:
          ((r = yu),
            (i = bu),
            (yu = n.stateNode.containerInfo),
            (bu = !0),
            xu(e, t, n),
            (yu = r),
            (bu = i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (xl(2, n, t), K || xl(4, n, t), xu(e, t, n));
          break;
        case 1:
          (K ||
            (Tl(n, t),
            (r = n.stateNode),
            typeof r.componentWillUnmount == `function` && Cl(n, t, r)),
            xu(e, t, n));
          break;
        case 21:
          xu(e, t, n);
          break;
        case 22:
          ((K = (r = K) || n.memoizedState !== null), xu(e, t, n), (K = r));
          break;
        case 30:
          (Tl(n, t), xu(e, t, n));
          break;
        case 7:
          (K || Tl(n, t), xu(e, t, n));
          break;
        default:
          xu(e, t, n);
      }
    }
    function Cu(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
      ) {
        e = e.dehydrated;
        try {
          Hh(e);
        } catch (e) {
          Z(t, t.return, e);
        }
      }
    }
    function wu(e, t) {
      if (
        t.memoizedState === null &&
        ((e = t.alternate),
        e !== null &&
          ((e = e.memoizedState),
          e !== null && ((e = e.dehydrated), e !== null)))
      )
        try {
          Hh(e);
        } catch (e) {
          Z(t, t.return, e);
        }
    }
    function Tu(e) {
      switch (e.tag) {
        case 31:
        case 13:
        case 19:
          var t = e.stateNode;
          return (t === null && (t = e.stateNode = new ou()), t);
        case 22:
          return (
            (e = e.stateNode),
            (t = e._retryCache),
            t === null && (t = e._retryCache = new ou()),
            t
          );
        default:
          throw Error(s(435, e.tag));
      }
    }
    function Eu(e, t) {
      var n = Tu(e);
      t.forEach(function (t) {
        if (!n.has(t)) {
          n.add(t);
          var r = vf.bind(null, e, t);
          t.then(r, r);
        }
      });
    }
    function Du(e, t, n) {
      var r = t.deletions;
      if (r !== null)
        for (var i = 0; i < r.length; i++) {
          var a = r[i],
            o = e,
            c = t,
            l = c;
          e: for (; l !== null;) {
            switch (l.tag) {
              case 27:
                if (Sp(l.type)) {
                  ((yu = l.stateNode), (bu = !1));
                  break e;
                }
                break;
              case 5:
                ((yu = l.stateNode), (bu = !1));
                break e;
              case 3:
              case 4:
                ((yu = l.stateNode.containerInfo), (bu = !0));
                break e;
            }
            l = l.return;
          }
          if (yu === null) throw Error(s(160));
          (Su(o, c, a),
            (yu = null),
            (bu = !1),
            (o = a.alternate),
            o !== null && (o.return = null),
            (a.return = null));
        }
      if (t.subtreeFlags & 13886)
        for (t = t.child; t !== null;) (ku(t, e, n), (t = t.sibling));
    }
    var Ou = null;
    function ku(e, t, n) {
      var r = e.alternate,
        i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            i & 4 &&
            ((r = e.updateQueue),
            (r = r === null ? null : r.events),
            r !== null)
          )
            for (var a = 0; a < r.length; a++) {
              var o = r[a];
              o.ref.impl = o.nextImpl;
            }
          (Du(t, e, n),
            Au(e),
            i & 4 && (xl(3, e, e.return), bl(3, e), xl(5, e, e.return)));
          break;
        case 1:
          (Du(t, e, n),
            Au(e),
            i & 512 && (K || r === null || Tl(r, r.return)),
            i & 64 &&
              ru &&
              ((e = e.updateQueue),
              e !== null &&
                ((t = e.callbacks),
                t !== null &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = n === null ? t : n.concat(t))))));
          break;
        case 26:
          if (
            ((a = Ou),
            Du(t, e, n),
            Au(e),
            i & 512 && (K || r === null || Tl(r, r.return)),
            i & 4)
          ) {
            if (
              ((i = r === null ? null : r.memoizedState),
              (n = e.memoizedState),
              r === null)
            ) {
              if (n === null) {
                if (e.stateNode === null) {
                  if (ru)
                    e.stateNode = fp(
                      e.type,
                      e.memoizedProps,
                      t.containerInfo,
                      e,
                    );
                  else {
                    e: {
                      ((t = e.type),
                        (n = e.memoizedProps),
                        (i = a.ownerDocument || a));
                      t: switch (t) {
                        case `title`:
                          ((r = i.getElementsByTagName(`title`)[0]),
                            (!r ||
                              r[jt] ||
                              r[wt] ||
                              r.namespaceURI === `http://www.w3.org/2000/svg` ||
                              r.hasAttribute(`itemprop`)) &&
                              ((r = i.createElement(t)),
                              i.head.insertBefore(
                                r,
                                i.querySelector(`head > title`),
                              )),
                            np(r, t, n),
                            (r[wt] = e),
                            Rt(r),
                            (t = r));
                          break e;
                        case `link`:
                          if (
                            (a = Gm(`link`, `href`, i).get(t + (n.href || ``)))
                          ) {
                            for (o = 0; o < a.length; o++)
                              if (
                                ((r = a[o]),
                                r.getAttribute(`href`) ===
                                  (n.href == null || n.href === ``
                                    ? null
                                    : n.href) &&
                                  r.getAttribute(`rel`) ===
                                    (n.rel == null ? null : n.rel) &&
                                  r.getAttribute(`title`) ===
                                    (n.title == null ? null : n.title) &&
                                  r.getAttribute(`crossorigin`) ===
                                    (n.crossOrigin == null
                                      ? null
                                      : n.crossOrigin))
                              ) {
                                a.splice(o, 1);
                                break t;
                              }
                          }
                          ((r = i.createElement(t)),
                            np(r, t, n),
                            i.head.appendChild(r));
                          break;
                        case `meta`:
                          if (
                            (a = Gm(`meta`, `content`, i).get(
                              t + (n.content || ``),
                            ))
                          ) {
                            for (o = 0; o < a.length; o++)
                              if (
                                ((r = a[o]),
                                r.getAttribute(`content`) ===
                                  (n.content == null ? null : `` + n.content) &&
                                  r.getAttribute(`name`) ===
                                    (n.name == null ? null : n.name) &&
                                  r.getAttribute(`property`) ===
                                    (n.property == null ? null : n.property) &&
                                  r.getAttribute(`http-equiv`) ===
                                    (n.httpEquiv == null
                                      ? null
                                      : n.httpEquiv) &&
                                  r.getAttribute(`charset`) ===
                                    (n.charSet == null ? null : n.charSet))
                              ) {
                                a.splice(o, 1);
                                break t;
                              }
                          }
                          ((r = i.createElement(t)),
                            np(r, t, n),
                            i.head.appendChild(r));
                          break;
                        default:
                          throw Error(s(468, t));
                      }
                      ((r[wt] = e), Rt(r), (t = r));
                    }
                    e.stateNode = t;
                  }
                } else ru || Km(a, e.type, e.stateNode);
              } else e.stateNode = Bm(a, n, e.memoizedProps);
            } else
              i === n
                ? n === null &&
                  e.stateNode !== null &&
                  Ml(e, e.memoizedProps, r.memoizedProps)
                : (i === null
                    ? ((t = r.stateNode),
                      t === null || K || t.parentNode.removeChild(t))
                    : i.count--,
                  n === null
                    ? ru || Km(a, e.type, e.stateNode)
                    : Bm(a, n, e.memoizedProps));
          }
          break;
        case 27:
          (Du(t, e, n),
            Au(e),
            i & 512 && (K || r === null || Tl(r, r.return)),
            r !== null && i & 4 && Ml(e, e.memoizedProps, r.memoizedProps));
          break;
        case 5:
          if (
            ((a = iu),
            (iu = !1),
            Du(t, e, n),
            (iu = a),
            Au(e),
            i & 512 && (K || r === null || Tl(r, r.return)),
            e.flags & 32)
          ) {
            t = e.stateNode;
            try {
              (un(t, ``), (L = !0));
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          (i & 4 &&
            e.stateNode != null &&
            ((t = e.memoizedProps), Ml(e, t, r === null ? t : r.memoizedProps)),
            i & 1024 && (au = !0));
          break;
        case 6:
          if ((Du(t, e, n), Au(e), i & 4)) {
            if (e.stateNode === null) throw Error(s(162));
            ((t = e.memoizedProps), (n = e.stateNode));
            try {
              ((n.nodeValue = t), (L = !0));
            } catch (t) {
              Z(e, e.return, t);
            }
          }
          break;
        case 3:
          if (
            ((L = !1),
            (Wm = null),
            (a = Ou),
            (Ou = bm(t.containerInfo)),
            Du(t, e, n),
            (Ou = a),
            Au(e),
            i & 4 && r !== null && r.memoizedState.isDehydrated)
          )
            try {
              Hh(t.containerInfo);
            } catch (t) {
              Z(e, e.return, t);
            }
          (au && ((au = !1), ju(e)), (L = !1));
          break;
        case 4:
          ((i = iu),
            (iu = ru),
            (r = Jt()),
            (a = Ou),
            (Ou = bm(e.stateNode.containerInfo)),
            Du(t, e, n),
            Au(e),
            (Ou = a),
            L && lu && (uu = !0),
            (L = r),
            (iu = i));
          break;
        case 12:
          (Du(t, e, n), Au(e));
          break;
        case 31:
          (Du(t, e, n),
            Au(e),
            i & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Eu(e, t))));
          break;
        case 13:
          (Du(t, e, n),
            Au(e),
            e.child.flags & 8192 &&
              (e.memoizedState !== null) !=
                (r !== null && r.memoizedState !== null) &&
              (md = He()),
            i & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Eu(e, t))));
          break;
        case 22:
          ((a = e.memoizedState !== null),
            (o = r !== null && r.memoizedState !== null));
          var c = ru,
            l = K,
            u = iu;
          ((ru = c || a),
            (iu = u || a),
            (K = l || o),
            Du(t, e, n),
            (K = l),
            (iu = u),
            (ru = c),
            Au(e),
            i & 8192 &&
              ((t = e.stateNode),
              (t._visibility = a ? t._visibility & -2 : t._visibility | 1),
              !a ||
                r === null ||
                o ||
                ru ||
                K ||
                ((t = o || K),
                (n = ru),
                (r = K),
                (ru = a || ru),
                (K = t),
                Fu(e, 2),
                (ru = n),
                (K = r)),
              (!a && iu) || hu(e, a)),
            i & 4 &&
              ((t = e.updateQueue),
              t !== null &&
                ((n = t.retryQueue),
                n !== null && ((t.retryQueue = null), Eu(e, n)))));
          break;
        case 19:
          (Du(t, e, n),
            Au(e),
            i & 4 &&
              ((t = e.updateQueue),
              t !== null && ((e.updateQueue = null), Eu(e, t))));
          break;
        case 30:
          (i & 512 && (K || r === null || Tl(r, r.return)),
            (i = Jt()),
            (a = lu),
            (o = (n & 335544064) === n),
            (c = e.memoizedProps),
            (lu = o && yi(c.default, c.update) !== `none`),
            Du(t, e, n),
            Au(e),
            o && r !== null && L && (e.flags |= 4),
            (lu = a),
            (L = i));
          break;
        case 21:
          break;
        case 7:
          (i & 512 && (K || r === null || Tl(r, r.return)),
            r && r.stateNode !== null && (r.stateNode._fragmentFiber = e));
        default:
          (Du(t, e, n), Au(e));
      }
    }
    function Au(e) {
      var t = e.flags;
      if (t & 2) {
        try {
          for (var n, r = e.return; r !== null;) {
            if (Nl(r)) {
              n = r;
              break;
            }
            r = r.return;
          }
          r = null;
          for (var i = e.return; i !== null;) {
            if (Al(i)) {
              var a = i.stateNode;
              r === null ? (r = [a]) : r.push(a);
            }
            if (kl(i)) break;
            i = i.return;
          }
          var o = r;
          if (n == null) throw Error(s(160));
          switch (n.tag) {
            case 27:
              var c = n.stateNode;
              Il(e, Pl(e), c, o);
              break;
            case 5:
              var l = n.stateNode;
              (n.flags & 32 && (un(l, ``), (n.flags &= -33)),
                Il(e, Pl(e), l, o));
              break;
            case 3:
            case 4:
              var u = n.stateNode.containerInfo;
              Fl(e, Pl(e), u, o);
              break;
            default:
              throw Error(s(161));
          }
        } catch (t) {
          Z(e, e.return, t);
        }
        e.flags &= -3;
      }
      t & 4096 && (e.flags &= -4097);
    }
    function ju(e) {
      if (e.subtreeFlags & 1024)
        for (e = e.child; e !== null;) {
          var t = e;
          (ju(t),
            t.tag === 5 &&
              t.flags & 1024 &&
              ((t = t.stateNode), (gh = !0), t.reset(), (gh = !1)),
            (e = e.sibling));
        }
    }
    function Mu(e, t) {
      if (t.subtreeFlags & 9270)
        for (t = t.child; t !== null;) (Nu(t, e), (t = t.sibling));
      else nu(t, !1);
    }
    function Nu(e, t) {
      var n = e.alternate;
      if (n === null) Jl(e, !1);
      else
        switch (e.tag) {
          case 3:
            if (((du = cu = !1), Hl(), Mu(t, e), !cu && !uu)) {
              if (((e = Vl), e !== null))
                for (var r = 0; r < e.length; r += 3) {
                  n = e[r];
                  var i = e[r + 1];
                  (Ep(n, e[r + 2]),
                    (n = n.ownerDocument.documentElement),
                    n !== null &&
                      n.animate(
                        { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                        {
                          duration: 0,
                          fill: `forwards`,
                          pseudoElement: `::view-transition-group(` + i + `)`,
                        },
                      ));
                }
              ((e = t.containerInfo),
                (e =
                  e.nodeType === 9
                    ? e.documentElement
                    : e.ownerDocument.documentElement),
                e !== null &&
                  e.style.viewTransitionName === `` &&
                  ((e.style.viewTransitionName = `none`),
                  e.animate(
                    { opacity: [0, 0], pointerEvents: [`none`, `none`] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition-group(root)`,
                    },
                  ),
                  e.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: `forwards`,
                      pseudoElement: `::view-transition`,
                    },
                  )),
                (du = !0));
            }
            Vl = null;
            break;
          case 5:
            Mu(t, e);
            break;
          case 4:
            ((r = cu), (cu = !1), Mu(t, e), cu && (uu = !0), (cu = r));
            break;
          case 22:
            e.memoizedState === null &&
              (n.memoizedState === null ? Mu(t, e) : Jl(e, !1));
            break;
          case 30:
            ((r = cu), (i = Hl()), (cu = !1), Mu(t, e), cu && (e.flags |= 4));
            var a = e.memoizedProps,
              o = e.stateNode;
            ((t = _i(a, o)), (o = _i(n.memoizedProps, o)));
            var s = yi(a.default, a.update);
            (s === `none`
              ? (t = !1)
              : ((a = n.memoizedState),
                (n.memoizedState = null),
                (n = e.child),
                (Ul = 0),
                (t = tu(e, n, t, o, s, a, !0)),
                Ul !== (a === null ? 0 : a.length) && (e.flags |= 32)),
              e.flags & 4 && t
                ? (Nd(e, e.memoizedProps.onUpdate), (Vl = i))
                : i !== null && (i.push.apply(i, Vl), (Vl = i)),
              (cu = e.flags & 32 ? !0 : r));
            break;
          default:
            Mu(t, e);
        }
    }
    function Pu(e, t) {
      if (t.subtreeFlags & 8772)
        for (t = t.child; t !== null;) (mu(e, t.alternate, t), (t = t.sibling));
    }
    function Fu(e, t) {
      for (e = e.child; e !== null;) {
        var n = e,
          r = t;
        switch (n.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (xl(4, n, n.return), Fu(n, r));
            break;
          case 1:
            Tl(n, n.return);
            var i = n.stateNode;
            (typeof i.componentWillUnmount == `function` && Cl(n, n.return, i),
              Fu(n, r));
            break;
          case 27:
            r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
          case 5:
            (Tl(n, n.return), (n.tag !== 5 && n.tag !== 27) || Ol(n), Fu(n, r));
            break;
          case 6:
            Ol(n);
            break;
          case 26:
            (Tl(n, n.return),
              (i = n.stateNode),
              n.memoizedState !== null ||
                i === null ||
                K ||
                i.parentNode.removeChild(i),
              Fu(n, r));
            break;
          case 22:
            n.memoizedState === null && Fu(n, r);
            break;
          case 30:
            (Tl(n, n.return), Fu(n, r));
            break;
          case 7:
            Tl(n, n.return);
          default:
            Fu(n, r);
        }
        e = e.sibling;
      }
    }
    function Iu(e, t, n) {
      for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
        var r = t.alternate,
          i = e,
          a = t,
          o = a.flags,
          s = !!(n & 1);
        switch (a.tag) {
          case 0:
          case 11:
          case 15:
            (Iu(i, a, n), bl(4, a));
            break;
          case 1:
            if (
              (Iu(i, a, n),
              (r = a),
              (i = r.stateNode),
              typeof i.componentDidMount == `function`)
            )
              try {
                i.componentDidMount();
              } catch (e) {
                Z(r, r.return, e);
              }
            if (((r = a), (i = r.updateQueue), i !== null)) {
              var c = r.stateNode;
              try {
                var l = i.shared.hiddenCallbacks;
                if (l !== null)
                  for (
                    i.shared.hiddenCallbacks = null, i = 0;
                    i < l.length;
                    i++
                  )
                    xo(l[i], c);
              } catch (e) {
                Z(r, r.return, e);
              }
            }
            (s && o & 64 && Sl(a), wl(a, a.return));
            break;
          case 27:
            n & 2 && Ll(a);
          case 5:
            ((a.tag !== 5 && a.tag !== 27) || Dl(a),
              Iu(i, a, n),
              s && r === null && o & 4 && jl(a),
              wl(a, a.return));
            break;
          case 6:
            Dl(a);
            break;
          case 26:
            ((c = a.stateNode),
              a.memoizedState !== null ||
                c === null ||
                ru ||
                Km(bm(c.ownerDocument), a.type, c),
              Iu(i, a, n),
              s && r === null && o & 4 && jl(a),
              wl(a, a.return));
            break;
          case 12:
            Iu(i, a, n);
            break;
          case 31:
            (Iu(i, a, n), s && o & 4 && Cu(i, a));
            break;
          case 13:
            (Iu(i, a, n), s && o & 4 && wu(i, a));
            break;
          case 22:
            (a.memoizedState === null && Iu(i, a, n), wl(a, a.return));
            break;
          case 30:
            (Iu(i, a, n), wl(a, a.return));
            break;
          case 7:
            wl(a, a.return);
          default:
            Iu(i, a, n);
        }
        t = t.sibling;
      }
    }
    function Lu(e, t) {
      var n = null;
      (e !== null &&
        e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (n = e.memoizedState.cachePool.pool),
        (e = null),
        t.memoizedState !== null &&
          t.memoizedState.cachePool !== null &&
          (e = t.memoizedState.cachePool.pool),
        e !== n && (e != null && e.refCount++, n != null && Aa(n)));
    }
    function Ru(e, t) {
      ((e = null),
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        (t = t.memoizedState.cache),
        t !== e && (t.refCount++, e != null && Aa(e)));
    }
    function zu(e, t, n, r) {
      var i = (n & 335544064) === n;
      if (t.subtreeFlags & (i ? 10262 : 10256))
        for (t = t.child; t !== null;) (Bu(e, t, n, r), (t = t.sibling));
      else i && eu(t);
    }
    function Bu(e, t, n, r) {
      var i = (n & 335544064) === n;
      i &&
        t.alternate === null &&
        t.return !== null &&
        t.return.alternate !== null &&
        $l(t);
      var a = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (zu(e, t, n, r), a & 2048 && bl(9, t));
          break;
        case 1:
          zu(e, t, n, r);
          break;
        case 3:
          (zu(e, t, n, r),
            i &&
              du &&
              ((e = e.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === `HTML`
                    ? e.ownerDocument.body
                    : e),
              e.style.viewTransitionName === `root` &&
                (e.style.viewTransitionName = ``),
              (e = e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === `none` &&
                (e.style.viewTransitionName = ``)),
            a & 2048 &&
              ((a = null),
              t.alternate !== null && (a = t.alternate.memoizedState.cache),
              (t = t.memoizedState.cache),
              t !== a && (t.refCount++, a != null && Aa(a))));
          break;
        case 12:
          if (a & 2048) {
            (zu(e, t, n, r), (a = t.stateNode));
            try {
              var o = t.memoizedProps,
                s = o.id,
                c = o.onPostCommit;
              typeof c == `function` &&
                c(
                  s,
                  t.alternate === null ? `mount` : `update`,
                  a.passiveEffectDuration,
                  -0,
                );
            } catch (e) {
              Z(t, t.return, e);
            }
          } else zu(e, t, n, r);
          break;
        case 31:
        case 13:
          zu(e, t, n, r);
          break;
        case 23:
          break;
        case 22:
          ((o = t.stateNode),
            (s = t.alternate),
            t.memoizedState === null
              ? (i && s !== null && s.memoizedState !== null && $l(t),
                o._visibility & 2
                  ? zu(e, t, n, r)
                  : ((o._visibility |= 2),
                    Vu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)))
              : (i && s !== null && s.memoizedState === null && $l(s),
                o._visibility & 2 ? zu(e, t, n, r) : Hu(e, t)),
            a & 2048 && Lu(s, t));
          break;
        case 24:
          (zu(e, t, n, r), a & 2048 && Ru(t.alternate, t));
          break;
        case 30:
          (i &&
            ((a = t.alternate),
            a !== null && (Kl(a.child, !0), Kl(t.child, !0))),
            zu(e, t, n, r));
          break;
        default:
          zu(e, t, n, r);
      }
    }
    function Vu(e, t, n, r, i) {
      for (
        i = i && (!!(t.subtreeFlags & 10256) || !1), t = t.child;
        t !== null;
      ) {
        var a = e,
          o = t,
          s = n,
          c = r,
          l = o.flags;
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            (Vu(a, o, s, c, i), bl(8, o));
            break;
          case 23:
            break;
          case 22:
            var u = o.stateNode;
            (o.memoizedState === null
              ? ((u._visibility |= 2), Vu(a, o, s, c, i))
              : u._visibility & 2
                ? Vu(a, o, s, c, i)
                : Hu(a, o),
              i && l & 2048 && Lu(o.alternate, o));
            break;
          case 24:
            (Vu(a, o, s, c, i), i && l & 2048 && Ru(o.alternate, o));
            break;
          default:
            Vu(a, o, s, c, i);
        }
        t = t.sibling;
      }
    }
    function Hu(e, t) {
      if (t.subtreeFlags & 10256)
        for (t = t.child; t !== null;) {
          var n = e,
            r = t,
            i = r.flags;
          switch (r.tag) {
            case 22:
              (Hu(n, r), i & 2048 && Lu(r.alternate, r));
              break;
            case 24:
              (Hu(n, r), i & 2048 && Ru(r.alternate, r));
              break;
            default:
              Hu(n, r);
          }
          t = t.sibling;
        }
    }
    var Uu = 8192;
    function Wu(e, t, n) {
      if (e.subtreeFlags & Uu)
        for (e = e.child; e !== null;) (Gu(e, t, n), (e = e.sibling));
    }
    function Gu(e, t, n) {
      switch (e.tag) {
        case 26:
          (Wu(e, t, n),
            e.flags & Uu &&
              (e.memoizedState === null
                ? ((e = e.stateNode), (t & 335544128) === t && Zm(n, e))
                : Qm(n, Ou, e.memoizedState, e.memoizedProps)));
          break;
        case 5:
          (Wu(e, t, n),
            e.flags & Uu &&
              ((e = e.stateNode), (t & 335544128) === t && Zm(n, e)));
          break;
        case 3:
        case 4:
          var r = Ou;
          ((Ou = bm(e.stateNode.containerInfo)), Wu(e, t, n), (Ou = r));
          break;
        case 22:
          e.memoizedState === null &&
            ((r = e.alternate),
            r !== null && r.memoizedState !== null
              ? ((r = Uu), (Uu = 16777216), Wu(e, t, n), (Uu = r))
              : Wu(e, t, n));
          break;
        case 30:
          if (
            (e.flags & Uu) !== 0 &&
            ((r = e.memoizedProps.name), r != null && r !== `auto`)
          ) {
            var i = e.stateNode;
            ((i.paired = null), zl === null && (zl = new Map()), zl.set(r, i));
          }
          Wu(e, t, n);
          break;
        default:
          Wu(e, t, n);
      }
    }
    function Ku(e) {
      var t = e.alternate;
      if (t !== null && ((e = t.child), e !== null)) {
        t.child = null;
        do ((t = e.sibling), (e.sibling = null), (e = t));
        while (e !== null);
      }
    }
    function qu(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((su = r), Xu(r, e));
          }
        Ku(e);
      }
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) (Ju(e), (e = e.sibling));
    }
    function Ju(e) {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (qu(e), e.flags & 2048 && xl(9, e, e.return));
          break;
        case 3:
        case 12:
          qu(e);
          break;
        case 22:
          var t = e.stateNode;
          e.memoizedState !== null &&
          t._visibility & 2 &&
          (e.return === null || e.return.tag !== 13)
            ? ((t._visibility &= -3), Yu(e))
            : qu(e);
          break;
        default:
          qu(e);
      }
    }
    function Yu(e) {
      var t = e.deletions;
      if (e.flags & 16) {
        if (t !== null)
          for (var n = 0; n < t.length; n++) {
            var r = t[n];
            ((su = r), Xu(r, e));
          }
        Ku(e);
      }
      for (e = e.child; e !== null;) {
        switch (((t = e), t.tag)) {
          case 0:
          case 11:
          case 15:
            (xl(8, t, t.return), Yu(t));
            break;
          case 22:
            ((n = t.stateNode),
              n._visibility & 2 && ((n._visibility &= -3), Yu(t)));
            break;
          default:
            Yu(t);
        }
        e = e.sibling;
      }
    }
    function Xu(e, t) {
      for (; su !== null;) {
        var n = su;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            xl(8, n, t);
            break;
          case 23:
          case 22:
            if (
              n.memoizedState !== null &&
              n.memoizedState.cachePool !== null
            ) {
              var r = n.memoizedState.cachePool.pool;
              r != null && r.refCount++;
            }
            break;
          case 24:
            Aa(n.memoizedState.cache);
        }
        if (((r = n.child), r !== null)) ((r.return = n), (su = r));
        else
          for (n = e; su !== null;) {
            r = su;
            var i = r.sibling,
              a = r.return;
            if ((vu(r), r === n)) {
              su = null;
              break;
            }
            if (i !== null) {
              ((i.return = a), (su = i));
              break;
            }
            su = a;
          }
      }
    }
    var Zu = {
        getCacheForType: function (e) {
          var t = Sa(Oa),
            n = t.data.get(e);
          return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
        },
        cacheSignal: function () {
          return Sa(Oa).controller.signal;
        },
      },
      Qu = typeof WeakMap == `function` ? WeakMap : Map,
      q = 0,
      $u = null,
      J = null,
      Y = 0,
      X = 0,
      ed = null,
      td = !1,
      nd = !1,
      rd = !1,
      id = 0,
      ad = 0,
      od = 0,
      sd = 0,
      cd = 0,
      ld = 0,
      ud = 0,
      dd = null,
      fd = null,
      pd = !1,
      md = 0,
      hd = 0,
      gd = 1 / 0,
      _d = null,
      vd = null,
      yd = 0,
      bd = null,
      xd = null,
      Sd = 0,
      Cd = 0,
      wd = null,
      Td = null,
      Ed = null,
      Dd = null,
      Od = null,
      kd = 0,
      Ad = null;
    function jd() {
      return q & 2 && Y !== 0 ? Y & -Y : N.T === null ? xt() : Pf();
    }
    function Md() {
      if (ld === 0) {
        if (!(Y & 536870912) || H) {
          var e = at;
          ((at <<= 1), !(at & 3932160) && (at = 262144), (ld = e));
        } else ld = 536870912;
      }
      return ((e = Oo.current), e !== null && (e.flags |= 32), ld);
    }
    function Nd(e, t) {
      if (t != null) {
        var n = e.stateNode,
          r = n.ref;
        (r === null && (r = n.ref = Pp(_i(e.memoizedProps, n))),
          Dd === null && (Dd = []),
          Dd.push(t.bind(null, r)));
      }
    }
    function Pd(e, t, n) {
      (((e === $u && (X === 2 || X === 9)) || e.cancelPendingCommit !== null) &&
        (Vd(e, 0), Rd(e, Y, ld, !1)),
        mt(e, n),
        (q & 2 && e === $u) ||
          (e === $u && (!(q & 2) && (sd |= n), ad === 4 && Rd(e, Y, ld, !1)),
          Ef(e)));
    }
    function Fd(e, t, n) {
      if (q & 6) throw Error(s(327));
      var r = (!n && !(t & 127) && (t & e.expiredLanes) === 0) || lt(e, t),
        i = r ? Yd(e, t) : qd(e, t, !0),
        a = r;
      do {
        if (i === 0) {
          nd && !r && Rd(e, t, 0, !1);
          break;
        }
        if (((n = e.current.alternate), a && !Ld(n)))
          ((i = qd(e, t, !1)), (a = !1));
        else {
          if (i === 2) {
            if (((a = t), e.errorRecoveryDisabledLanes & a)) var o = 0;
            else
              ((o = e.pendingLanes & -536870913),
                (o = o === 0 ? (o & 536870912 ? 536870912 : 0) : o));
            if (o !== 0) {
              t = o;
              e: {
                var c = e;
                i = dd;
                var l = c.current.memoizedState.isDehydrated;
                if (
                  (l && (Vd(c, o).flags |= 256),
                  (o = qd(c, o, !1)),
                  o !== 2 && o !== 6)
                ) {
                  if (rd && !l) {
                    ((c.errorRecoveryDisabledLanes |= a), (sd |= a), (i = 4));
                    break e;
                  }
                  ((a = fd),
                    (fd = i),
                    a !== null &&
                      (fd === null ? (fd = a) : fd.push.apply(fd, a)));
                }
                i = o;
              }
              if (((a = !1), i !== 2)) continue;
            }
          }
          if (i === 1) {
            (Vd(e, 0), Rd(e, t, 0, !0));
            break;
          }
          e: {
            switch (((r = e), (a = i))) {
              case 0:
              case 1:
                throw Error(s(345));
              case 4:
                if ((t & 4194048) !== t && (t & 62914560) !== t) break;
              case 6:
                Rd(r, t, ld, !td);
                break e;
              case 2:
                fd = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(s(329));
            }
            if ((t & 62914560) === t && ((i = md + 300 - He()), 10 < i)) {
              if ((Rd(r, t, ld, !td), ct(r, 0, !0) !== 0)) break e;
              ((Sd = t),
                (r.timeoutHandle = gp(
                  Id.bind(
                    null,
                    r,
                    n,
                    fd,
                    _d,
                    pd,
                    t,
                    ld,
                    sd,
                    ud,
                    td,
                    a,
                    `Throttled`,
                    -0,
                    0,
                  ),
                  i,
                )));
              break e;
            }
            Id(r, n, fd, _d, pd, t, ld, sd, ud, td, a, null, -0, 0);
          }
          break;
        }
      } while (1);
      Ef(e);
    }
    function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
      e.timeoutHandle = -1;
      var m = t.subtreeFlags,
        h = (a & 335544064) === a;
      ((d = null),
        (h || m & 8192 || (m & 16785408) == 16785408) &&
        ((d = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: vn,
        }),
        (zl = null),
        Gu(t, a, d),
        h &&
          ((m = d),
          (h = e.containerInfo),
          (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition),
          h != null &&
            (m.count++,
            (m.waitingForViewTransition = !0),
            (m = nh.bind(m)),
            h.finished.then(m, m))),
        (m =
          (a & 62914560) === a
            ? md - He()
            : (a & 4194048) === a
              ? hd - He()
              : 0),
        (m = eh(d, m)),
        m !== null)
          ? ((Sd = a),
            (e.cancelPendingCommit = m(
              nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p),
            )),
            Rd(e, a, o, !l))
          : nf(e, t, a, n, r, i, o, s, c, l, u, d));
    }
    function Ld(e) {
      for (var t = e; ;) {
        var n = t.tag;
        if (
          (n === 0 || n === 11 || n === 15) &&
          t.flags & 16384 &&
          ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
        )
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              a = i.getSnapshot;
            i = i.value;
            try {
              if (!Vr(a(), i)) return !1;
            } catch {
              return !1;
            }
          }
        if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
          ((n.return = t), (t = n));
        else {
          if (t === e) break;
          for (; t.sibling === null;) {
            if (t.return === null || t.return === e) return !0;
            t = t.return;
          }
          ((t.sibling.return = t.return), (t = t.sibling));
        }
      }
      return !0;
    }
    function Rd(e, t, n, r) {
      ((t = ut(e, t)),
        (t &= ~cd),
        (t &= ~sd),
        (e.suspendedLanes |= t),
        (e.pingedLanes &= ~t),
        r && (e.warmLanes |= t),
        (r = e.expirationTimes));
      for (var i = t; 0 < i;) {
        var a = 31 - et(i),
          o = 1 << a;
        ((r[a] = -1), (i &= ~o));
      }
      n !== 0 && gt(e, n, t);
    }
    function zd() {
      return q & 6 ? !0 : (Df(0, !1), !1);
    }
    function Bd() {
      if (J !== null) {
        if (X === 0) var e = J.return;
        else ((e = J), (ma = pa = null), ns(e), (no = null), (ro = 0), (e = J));
        for (; e !== null;) (yl(e.alternate, e), (e = e.return));
        J = null;
      }
    }
    function Vd(e, t) {
      var n = e.timeoutHandle;
      return (
        n !== -1 && ((e.timeoutHandle = -1), _p(n)),
        (n = e.cancelPendingCommit),
        n !== null && ((e.cancelPendingCommit = null), n()),
        (Sd = 0),
        Bd(),
        ($u = e),
        (J = n = Pi(e.current, null)),
        (Y = t),
        (X = 0),
        (ed = null),
        (td = !1),
        (nd = lt(e, t)),
        (rd = !1),
        (ud = ld = cd = sd = od = ad = 0),
        (fd = dd = null),
        (pd = !1),
        (id = ut(e, t)),
        wi(),
        n
      );
    }
    function Hd(e, t) {
      ((W = null),
        (N.H = fc),
        t === Ka || t === Ja
          ? ((t = eo()), (X = 3))
          : t === qa
            ? ((t = eo()), (X = 4))
            : (X =
                t === Ac
                  ? 8
                  : typeof t == `object` && t && typeof t.then == `function`
                    ? 6
                    : 1),
        (ed = t),
        J === null && ((ad = 1), wc(e, Hi(t, e.current))));
    }
    function Ud() {
      var e = Oo.current;
      return e === null
        ? !0
        : (Y & 4194048) === Y
          ? ko === null
          : (Y & 62914560) === Y || Y & 536870912
            ? e === ko
            : !1;
    }
    function Wd() {
      var e = N.H;
      return ((N.H = fc), e === null ? fc : e);
    }
    function Gd() {
      var e = N.A;
      return ((N.A = Zu), e);
    }
    function Kd() {
      ((ad = 4),
        td || ((Y & 4194048) !== Y && Oo.current !== null) || (nd = !0),
        (!(od & 0x7ffffff) && !(sd & 0x7ffffff)) ||
          $u === null ||
          Rd($u, Y, ld, !1));
    }
    function qd(e, t, n) {
      var r = q;
      q |= 2;
      var i = Wd(),
        a = Gd();
      (($u !== e || Y !== t) && ((_d = null), Vd(e, t)), (t = !1));
      var o = ad;
      e: do
        try {
          if (X !== 0 && J !== null) {
            var s = J,
              c = ed;
            switch (X) {
              case 8:
                (Bd(), (o = 6));
                break e;
              case 3:
              case 2:
              case 9:
              case 6:
                Oo.current === null && (t = !0);
                var l = X;
                if (((X = 0), (ed = null), $d(e, s, c, l), n && nd)) {
                  o = 0;
                  break e;
                }
                break;
              default:
                ((l = X), (X = 0), (ed = null), $d(e, s, c, l));
            }
          }
          (Jd(), (o = ad));
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        t && e.shellSuspendCounter++,
        (ma = pa = null),
        (q = r),
        (N.H = i),
        (N.A = a),
        J === null && (($u = null), (Y = 0), wi()),
        o
      );
    }
    function Jd() {
      for (; J !== null;) Zd(J);
    }
    function Yd(e, t) {
      var n = q;
      q |= 2;
      var r = Wd(),
        i = Gd();
      $u !== e || Y !== t
        ? ((_d = null), (gd = He() + 500), Vd(e, t))
        : (nd = lt(e, t));
      e: do
        try {
          if (X !== 0 && J !== null) {
            t = J;
            var a = ed;
            t: switch (X) {
              case 1:
                ((X = 0), (ed = null), $d(e, t, a, 1));
                break;
              case 2:
              case 9:
                if (Xa(a)) {
                  ((X = 0), (ed = null), Qd(t));
                  break;
                }
                ((t = function () {
                  ((X !== 2 && X !== 9) || $u !== e || (X = 7), Ef(e));
                }),
                  a.then(t, t));
                break e;
              case 3:
                X = 7;
                break e;
              case 4:
                X = 5;
                break e;
              case 7:
                Xa(a)
                  ? ((X = 0), (ed = null), Qd(t))
                  : ((X = 0), (ed = null), $d(e, t, a, 7));
                break;
              case 5:
                var o = null;
                switch (J.tag) {
                  case 26:
                    o = J.memoizedState;
                  case 5:
                  case 27:
                    var c = J;
                    if (o ? Ym(o) : c.stateNode.complete) {
                      ((X = 0), (ed = null));
                      var l = c.sibling;
                      if (l !== null) J = l;
                      else {
                        var u = c.return;
                        u === null ? (J = null) : ((J = u), ef(u));
                      }
                      break t;
                    }
                }
                ((X = 0), (ed = null), $d(e, t, a, 5));
                break;
              case 6:
                ((X = 0), (ed = null), $d(e, t, a, 6));
                break;
              case 8:
                (Bd(), (ad = 6));
                break e;
              default:
                throw Error(s(462));
            }
          }
          Xd();
          break;
        } catch (t) {
          Hd(e, t);
        }
      while (1);
      return (
        (ma = pa = null),
        (N.H = r),
        (N.A = i),
        (q = n),
        J === null ? (($u = null), (Y = 0), wi(), ad) : 0
      );
    }
    function Xd() {
      for (; J !== null && !Be();) Zd(J);
    }
    function Zd(e) {
      var t = ul(e.alternate, e, id);
      ((e.memoizedProps = e.pendingProps), t === null ? ef(e) : (J = t));
    }
    function Qd(e) {
      var t = e,
        n = t.alternate;
      switch (t.tag) {
        case 15:
        case 0:
          t = Wc(n, t, t.pendingProps, t.type, void 0, Y);
          break;
        case 11:
          t = Wc(n, t, t.pendingProps, t.type.render, t.ref, Y);
          break;
        case 5:
          ns(t);
          var r = t;
          r === ta &&
            (H
              ? (sa(r),
                r.tag === 5 && r.stateNode != null && (na = r.stateNode))
              : (sa(r), (H = !0)));
        default:
          (yl(n, t), (t = J = Fi(t, id)), (t = ul(n, t, id)));
      }
      ((e.memoizedProps = e.pendingProps), t === null ? ef(e) : (J = t));
    }
    function $d(e, t, n, r) {
      ((ma = pa = null), ns(t), (no = null), (ro = 0));
      var i = t.return;
      try {
        if (kc(e, i, t, n, Y)) {
          ((ad = 1), wc(e, Hi(n, e.current)), (J = null));
          return;
        }
      } catch (t) {
        if (i !== null) throw ((J = i), t);
        ((ad = 1), wc(e, Hi(n, e.current)), (J = null));
        return;
      }
      t.flags & 32768
        ? (H || r === 1
            ? (e = !0)
            : nd || Y & 536870912
              ? (e = !1)
              : ((td = e = !0),
                (r === 2 || r === 9 || r === 3 || r === 6) &&
                  ((r = Oo.current),
                  r !== null && r.tag === 13 && (r.flags |= 16384))),
          tf(t, e))
        : ef(t);
    }
    function ef(e) {
      var t = e;
      do {
        if (t.flags & 32768) {
          tf(t, td);
          return;
        }
        e = t.return;
        var n = _l(t.alternate, t, id);
        if (n !== null) {
          J = n;
          return;
        }
        if (((t = t.sibling), t !== null)) {
          J = t;
          return;
        }
        J = t = e;
      } while (t !== null);
      ad === 0 && (ad = 5);
    }
    function tf(e, t) {
      do {
        var n = vl(e.alternate, e);
        if (n !== null) {
          ((n.flags &= 32767), (J = n));
          return;
        }
        if (
          ((n = e.return),
          n !== null &&
            ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
          !t && ((e = e.sibling), e !== null))
        ) {
          J = e;
          return;
        }
        J = e = n;
      } while (e !== null);
      ((ad = 6), (J = null));
    }
    function nf(e, t, n, r, i, a, o, c, l, u, d, f) {
      e.cancelPendingCommit = null;
      do df();
      while (yd !== 0);
      if (q & 6) throw Error(s(327));
      if (t !== null) {
        if (t === e.current) throw Error(s(177));
        (e === $u && ((J = $u = null), (Y = 0)),
          (xd = t),
          (bd = e),
          (Sd = n),
          (wd = i),
          (Td = r),
          rf(e, t, n, o, c, l, f));
      }
    }
    function rf(e, t, n, r, i, a, o) {
      var s = t.lanes | t.childLanes;
      if (
        ((Cd = s),
        (s |= Ci),
        ht(e, n, s, r, i, a),
        (Dd = null),
        (n & 335544064) === n
          ? ((Od = Na(e)), (r = 10262))
          : ((Od = null), (r = 10256)),
        (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            yf(Ke, function () {
              return (ff(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (Rl = !1),
        (r = !!(t.flags & 13878)),
        t.subtreeFlags & 13878 || r)
      ) {
        ((r = N.T), (N.T = null), (i = P.p), (P.p = 2), (a = q), (q |= 4));
        try {
          fu(e, t, n);
        } finally {
          ((q = a), (P.p = i), (N.T = r));
        }
      }
      ((yd = 1),
        Rl
          ? (Ed = Mp(
              o,
              e.containerInfo,
              Od,
              sf,
              cf,
              of,
              lf,
              ff,
              af,
              null,
              null,
            ))
          : (sf(), cf(), lf()));
    }
    function af(e) {
      yd !== 0 && (0, bd.onRecoverableError)(e, { componentStack: null });
    }
    function of() {
      yd === 3 && ((yd = 0), Nu(xd, bd), (yd = 4));
    }
    function sf() {
      if (yd === 1) {
        yd = 0;
        var e = bd,
          t = xd,
          n = Sd,
          r = !!(t.flags & 13878);
        if (t.subtreeFlags & 13878 || r) {
          ((r = N.T), (N.T = null));
          var i = P.p;
          P.p = 2;
          var a = q;
          q |= 4;
          try {
            ((lu = uu = !1), ku(t, e, n), (n = cp));
            var o = qr(e.containerInfo),
              s = n.focusedElem,
              c = n.selectionRange;
            if (
              o !== s &&
              s &&
              s.ownerDocument &&
              Kr(s.ownerDocument.documentElement, s)
            ) {
              if (c !== null && Jr(s)) {
                var l = c.start,
                  u = c.end;
                if ((u === void 0 && (u = l), `selectionStart` in s))
                  ((s.selectionStart = l),
                    (s.selectionEnd = Math.min(u, s.value.length)));
                else {
                  var d = s.ownerDocument || document,
                    f = (d && d.defaultView) || window;
                  if (f.getSelection) {
                    var p = f.getSelection(),
                      m = s.textContent.length,
                      h = Math.min(c.start, m),
                      g = c.end === void 0 ? h : Math.min(c.end, m);
                    !p.extend && h > g && ((o = g), (g = h), (h = o));
                    var _ = Gr(s, h),
                      v = Gr(s, g);
                    if (
                      _ &&
                      v &&
                      (p.rangeCount !== 1 ||
                        p.anchorNode !== _.node ||
                        p.anchorOffset !== _.offset ||
                        p.focusNode !== v.node ||
                        p.focusOffset !== v.offset)
                    ) {
                      var y = d.createRange();
                      (y.setStart(_.node, _.offset),
                        p.removeAllRanges(),
                        h > g
                          ? (p.addRange(y), p.extend(v.node, v.offset))
                          : (y.setEnd(v.node, v.offset), p.addRange(y)));
                    }
                  }
                }
              }
              for (d = [], p = s; (p = p.parentNode);)
                p.nodeType === 1 &&
                  d.push({ element: p, left: p.scrollLeft, top: p.scrollTop });
              for (
                typeof s.focus == `function` && s.focus(), s = 0;
                s < d.length;
                s++
              ) {
                var b = d[s];
                ((b.element.scrollLeft = b.left),
                  (b.element.scrollTop = b.top));
              }
            }
            ((gh = !!sp), (cp = sp = null));
          } finally {
            ((q = a), (P.p = i), (N.T = r));
          }
        }
        ((e.current = t), (yd = 2));
      }
    }
    function cf() {
      if (yd === 2) {
        yd = 0;
        var e = bd,
          t = xd,
          n = !!(t.flags & 8772);
        if (t.subtreeFlags & 8772 || n) {
          ((n = N.T), (N.T = null));
          var r = P.p;
          P.p = 2;
          var i = q;
          q |= 4;
          try {
            mu(e, t.alternate, t);
          } finally {
            ((q = i), (P.p = r), (N.T = n));
          }
        }
        yd = 3;
      }
    }
    function lf() {
      if (yd === 4 || yd === 3) {
        yd = 0;
        var e = Ed;
        ((Ed = null), Ve());
        var t = bd,
          n = xd,
          r = Sd,
          i = Td,
          a = (r & 335544064) === r ? 10262 : 10256;
        if (
          ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0
            ? (yd = 5)
            : ((yd = 0), (xd = bd = null), uf(t, t.pendingLanes)),
          (a = t.pendingLanes),
          a === 0 && (vd = null),
          bt(r),
          (n = n.stateNode),
          Qe && typeof Qe.onCommitFiberRoot == `function`)
        )
          try {
            Qe.onCommitFiberRoot(Ze, n, void 0, (n.current.flags & 128) == 128);
          } catch {}
        if (i !== null) {
          ((n = N.T), (a = P.p), (P.p = 2), (N.T = null));
          try {
            for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
              var c = i[s];
              o(c.value, { componentStack: c.stack });
            }
          } finally {
            ((N.T = n), (P.p = a));
          }
        }
        if (
          ((i = Dd),
          (o = Od),
          (Od = null),
          i !== null && ((Dd = null), o === null && (o = []), e !== null))
        )
          for (c = 0; c < i.length; c++)
            ((n = (0, i[c])(o)), n !== void 0 && e.finished.finally(n));
        (Sd & 3 && df(),
          Ef(t),
          (a = t.pendingLanes),
          r & 261930 && a & 42
            ? t === Ad
              ? kd++
              : ((kd = 0), (Ad = t))
            : ((kd = 0), (Ad = null)),
          Df(0, !1));
      }
    }
    function uf(e, t) {
      (e.pooledCacheLanes &= t) === 0 &&
        ((t = e.pooledCache), t != null && ((e.pooledCache = null), Aa(t)));
    }
    function df() {
      return (
        Ed !== null && (Ed.skipTransition(), (Ed = null)),
        sf(),
        cf(),
        lf(),
        ff()
      );
    }
    function ff() {
      if (yd !== 5) return !1;
      var e = bd,
        t = Cd;
      Cd = 0;
      var n = bt(Sd),
        r = N.T,
        i = P.p;
      try {
        ((P.p = 32 > n ? 32 : n), (N.T = null), (n = wd), (wd = null));
        var a = bd,
          o = Sd;
        if (((yd = 0), (xd = bd = null), (Sd = 0), q & 6)) throw Error(s(331));
        var c = q;
        if (
          ((q |= 4),
          Ju(a.current),
          Bu(a, a.current, o, n),
          (q = c),
          Df(0, !1),
          Qe && typeof Qe.onPostCommitFiberRoot == `function`)
        )
          try {
            Qe.onPostCommitFiberRoot(Ze, a);
          } catch {}
        return !0;
      } finally {
        ((P.p = i), (N.T = r), uf(e, t));
      }
    }
    function pf(e, t, n) {
      ((t = Hi(n, t)),
        (t = Ec(e.stateNode, t, 2)),
        (e = ho(e, t, 2)),
        e !== null && (mt(e, 2), Ef(e)));
    }
    function Z(e, t, n) {
      if (e.tag === 3) pf(e, e, n);
      else
        for (; t !== null;) {
          if (t.tag === 3) {
            pf(t, e, n);
            break;
          }
          if (t.tag === 1) {
            var r = t.stateNode;
            if (
              typeof t.type.getDerivedStateFromError == `function` ||
              (typeof r.componentDidCatch == `function` &&
                (vd === null || !vd.has(r)))
            ) {
              ((e = Hi(n, e)),
                (n = Dc(2)),
                (r = ho(t, n, 2)),
                r !== null && (Oc(n, r, t, e), mt(r, 2), Ef(r)));
              break;
            }
          }
          t = t.return;
        }
    }
    function mf(e, t, n) {
      var r = e.pingCache;
      if (r === null) {
        r = e.pingCache = new Qu();
        var i = new Set();
        r.set(t, i);
      } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
      i.has(n) ||
        ((rd = !0), i.add(n), (e = hf.bind(null, e, t, n)), t.then(e, e));
    }
    function hf(e, t, n) {
      var r = e.pingCache;
      (r !== null && r.delete(t),
        (e.pingedLanes |= e.suspendedLanes & n),
        (e.warmLanes &= ~n),
        $u === e &&
          (Y & n) === n &&
          (ad === 4 || (ad === 3 && (Y & 62914560) === Y && 300 > He() - md)
            ? q & 2
              ? (cd |= n)
              : Vd(e, 0)
            : (cd |= n),
          ud === Y && (ud = 0)),
        Ef(e));
    }
    function gf(e, t) {
      (t === 0 && (t = ft()), (e = Di(e, t)), e !== null && (mt(e, t), Ef(e)));
    }
    function _f(e) {
      var t = e.memoizedState,
        n = 0;
      (t !== null && (n = t.retryLane), gf(e, n));
    }
    function vf(e, t) {
      var n = 0;
      switch (e.tag) {
        case 31:
        case 13:
          var r = e.stateNode,
            i = e.memoizedState;
          i !== null && (n = i.retryLane);
          break;
        case 19:
          r = e.stateNode;
          break;
        case 22:
          r = e.stateNode._retryCache;
          break;
        default:
          throw Error(s(314));
      }
      (r !== null && r.delete(t), gf(e, n));
    }
    function yf(e, t) {
      return Re(e, t);
    }
    var bf = null,
      xf = null,
      Sf = !1,
      Cf = !1,
      wf = !1,
      Tf = 0;
    function Ef(e) {
      (e !== xf &&
        e.next === null &&
        (xf === null ? (bf = xf = e) : (xf = xf.next = e)),
        (Cf = !0),
        Sf || ((Sf = !0), Nf()));
    }
    function Df(e, t) {
      if (!wf && Cf) {
        wf = !0;
        do
          for (var n = !1, r = bf; r !== null;) {
            if (!t) {
              if (e !== 0) {
                var i = r.pendingLanes;
                if (i === 0) var a = 0;
                else {
                  var o = r.suspendedLanes,
                    s = r.pingedLanes;
                  ((a = (1 << (31 - et(42 | e) + 1)) - 1),
                    (a &= i & ~(o & ~s)),
                    (a = a & 0xc000095 ? (a & 0xc000095) | 1 : a ? a | 2 : 0));
                }
                a !== 0 && ((n = !0), Mf(r, a));
              } else
                ((a = Y),
                  (a = ct(
                    r,
                    r === $u ? a : 0,
                    r.cancelPendingCommit !== null || r.timeoutHandle !== -1,
                  )),
                  !(a & 3) || lt(r, a) || ((n = !0), Mf(r, a)));
            }
            r = r.next;
          }
        while (n);
        wf = !1;
      }
    }
    function Of() {
      kf();
    }
    function kf() {
      Cf = Sf = !1;
      var e = 0;
      Tf !== 0 && hp() && (e = Tf);
      for (var t = He(), n = null, r = bf; r !== null;) {
        var i = r.next,
          a = Af(r, t);
        (a === 0
          ? ((r.next = null),
            n === null ? (bf = i) : (n.next = i),
            i === null && (xf = n))
          : ((n = r), (e !== 0 || a & 3) && (Cf = !0)),
          (r = i));
      }
      ((yd !== 0 && yd !== 5) || Df(e, !1), Tf !== 0 && (Tf = 0));
    }
    function Af(e, t) {
      for (
        var n = e.suspendedLanes,
          r = e.pingedLanes,
          i = e.expirationTimes,
          a = e.pendingLanes & -62914561;
        0 < a;
      ) {
        var o = 31 - et(a),
          s = 1 << o,
          c = i[o];
        (c === -1
          ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = dt(s, t))
          : c <= t && (e.expiredLanes |= s),
          (a &= ~s));
      }
      if (
        ((t = $u),
        (n = Y),
        (n = ct(
          e,
          e === t ? n : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        (r = e.callbackNode),
        n === 0 ||
          (e === t && (X === 2 || X === 9)) ||
          e.cancelPendingCommit !== null)
      )
        return (
          r !== null && r !== null && ze(r),
          (e.callbackNode = null),
          (e.callbackPriority = 0)
        );
      if (!(n & 3) || lt(e, n)) {
        if (((t = n & -n), t === e.callbackPriority)) return t;
        switch ((r !== null && ze(r), bt(n))) {
          case 2:
          case 8:
            n = Ge;
            break;
          case 32:
            n = Ke;
            break;
          case 268435456:
            n = Je;
            break;
          default:
            n = Ke;
        }
        return (
          (r = jf.bind(null, e)),
          (n = Re(n, r)),
          (e.callbackPriority = t),
          (e.callbackNode = n),
          t
        );
      }
      return (
        r !== null && r !== null && ze(r),
        (e.callbackPriority = 2),
        (e.callbackNode = null),
        2
      );
    }
    function jf(e, t) {
      if (yd !== 0 && yd !== 5)
        return ((e.callbackNode = null), (e.callbackPriority = 0), null);
      var n = e.callbackNode;
      if (df() && e.callbackNode !== n) return null;
      var r = Y;
      return (
        (r = ct(
          e,
          e === $u ? r : 0,
          e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
        )),
        r === 0
          ? null
          : (Fd(e, r, t),
            Af(e, He()),
            e.callbackNode != null && e.callbackNode === n
              ? jf.bind(null, e)
              : null)
      );
    }
    function Mf(e, t) {
      if (df()) return null;
      Fd(e, t, !0);
    }
    function Nf() {
      bp(function () {
        q & 6 ? Re(We, Of) : kf();
      });
    }
    function Pf() {
      if (Tf === 0) {
        var e = Ia;
        (e === 0 && ((e = it), (it <<= 1), !(it & 261888) && (it = 256)),
          (Tf = e));
      }
      return Tf;
    }
    function Ff(e) {
      return e == null || typeof e == `symbol` || typeof e == `boolean`
        ? null
        : typeof e == `function`
          ? e
          : _n(e);
    }
    function If(e, t, n, r, i) {
      if (t === `submit` && n && n.stateNode === i) {
        var a = Ff((i[Tt] || null).action),
          o = r.submitter;
        o &&
          ((t = (t = o[Tt] || null)
            ? Ff(t.formAction)
            : o.getAttribute(`formAction`)),
          t !== null && ((a = t), (o = null)));
        var s = new zn(`action`, `action`, null, r, i);
        e.push({
          event: s,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (r.defaultPrevented) {
                  if (Tf !== 0) {
                    var e = new FormData(i, o);
                    Qs(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      null,
                      e,
                    );
                  }
                } else
                  typeof a == `function` &&
                    (s.preventDefault(),
                    (e = new FormData(i, o)),
                    Qs(
                      n,
                      { pending: !0, data: e, method: i.method, action: a },
                      a,
                      e,
                    ));
              },
              currentTarget: i,
            },
          ],
        });
      }
    }
    for (var Lf = 0; Lf < mi.length; Lf++) {
      var Rf = mi[Lf];
      hi(Rf.toLowerCase(), `on` + (Rf[0].toUpperCase() + Rf.slice(1)));
    }
    (hi(oi, `onAnimationEnd`),
      hi(si, `onAnimationIteration`),
      hi(ci, `onAnimationStart`),
      hi(`dblclick`, `onDoubleClick`),
      hi(`focusin`, `onFocus`),
      hi(`focusout`, `onBlur`),
      hi(li, `onTransitionRun`),
      hi(ui, `onTransitionStart`),
      hi(di, `onTransitionCancel`),
      hi(fi, `onTransitionEnd`),
      Ut(`onMouseEnter`, [`mouseout`, `mouseover`]),
      Ut(`onMouseLeave`, [`mouseout`, `mouseover`]),
      Ut(`onPointerEnter`, [`pointerout`, `pointerover`]),
      Ut(`onPointerLeave`, [`pointerout`, `pointerover`]),
      Ht(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(
          ` `,
        ),
      ),
      Ht(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `,
        ),
      ),
      Ht(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      Ht(
        `onCompositionEnd`,
        `compositionend focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Ht(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `),
      ),
      Ht(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(
          ` `,
        ),
      ));
    var zf =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `,
        ),
      Bf = new Set(
        `beforetoggle cancel close invalid load scroll scrollend toggle`
          .split(` `)
          .concat(zf),
      );
    function Vf(e, t) {
      t = !!(t & 4);
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          i = r.event;
        r = r.listeners;
        e: {
          var a = void 0;
          if (t)
            for (var o = r.length - 1; 0 <= o; o--) {
              var s = r[o],
                c = s.instance,
                l = s.currentTarget;
              if (((s = s.listener), c !== a && i.isPropagationStopped()))
                break e;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                bi(e);
              }
              ((i.currentTarget = null), (a = c));
            }
          else
            for (o = 0; o < r.length; o++) {
              if (
                ((s = r[o]),
                (c = s.instance),
                (l = s.currentTarget),
                (s = s.listener),
                c !== a && i.isPropagationStopped())
              )
                break e;
              ((a = s), (i.currentTarget = l));
              try {
                a(i);
              } catch (e) {
                bi(e);
              }
              ((i.currentTarget = null), (a = c));
            }
        }
      }
    }
    function Q(e, t) {
      var n = t[Dt];
      n === void 0 && (n = t[Dt] = new Set());
      var r = e + `__bubble`;
      n.has(r) || (Gf(t, e, 2, !1), n.add(r));
    }
    function Hf(e, t, n) {
      var r = 0;
      (t && (r |= 4), Gf(n, e, r, t));
    }
    var Uf = `_reactListening` + Math.random().toString(36).slice(2);
    function Wf(e) {
      if (!e[Uf]) {
        ((e[Uf] = !0),
          Bt.forEach(function (t) {
            t !== `selectionchange` &&
              (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
          }));
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Uf] || ((t[Uf] = !0), Hf(`selectionchange`, !1, t));
      }
    }
    function Gf(e, t, n, r) {
      switch (Ch(t)) {
        case 2:
          var i = _h;
          break;
        case 8:
          i = vh;
          break;
        default:
          i = yh;
      }
      ((n = i.bind(null, t, n, e)),
        (i = void 0),
        !On ||
          (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) ||
          (i = !0),
        r
          ? i === void 0
            ? e.addEventListener(t, n, !0)
            : e.addEventListener(t, n, { capture: !0, passive: i })
          : i === void 0
            ? e.addEventListener(t, n, !1)
            : e.addEventListener(t, n, { passive: i }));
    }
    function Kf(e, t, n, r, i) {
      var a = r;
      if (!(t & 1) && !(t & 2) && r !== null)
        e: for (;;) {
          if (r === null) return;
          var o = r.tag;
          if (o === 3 || o === 4) {
            var s = r.stateNode.containerInfo;
            if (s === i) break;
            if (o === 4)
              for (o = r.return; o !== null;) {
                var c = o.tag;
                if ((c === 3 || c === 4) && o.stateNode.containerInfo === i)
                  return;
                o = o.return;
              }
            for (; s !== null;) {
              if (((o = Pt(s)), o === null)) return;
              if (((c = o.tag), c === 5 || c === 6 || c === 26 || c === 27)) {
                r = a = o;
                continue e;
              }
              s = s.parentNode;
            }
          }
          r = r.return;
        }
      Tn(function () {
        var r = a,
          i = bn(n),
          o = [];
        e: {
          var s = pi.get(e);
          if (s !== void 0) {
            var c = zn,
              u = e;
            switch (e) {
              case `keypress`:
                if (Pn(n) === 0) break e;
              case `keydown`:
              case `keyup`:
                c = rr;
                break;
              case `focusin`:
                ((u = `focus`), (c = Jn));
                break;
              case `focusout`:
                ((u = `blur`), (c = Jn));
                break;
              case `beforeblur`:
              case `afterblur`:
                c = Jn;
                break;
              case `click`:
                if (n.button === 2) break e;
              case `auxclick`:
              case `dblclick`:
              case `mousedown`:
              case `mousemove`:
              case `mouseup`:
              case `mouseout`:
              case `mouseover`:
              case `contextmenu`:
                c = Kn;
                break;
              case `drag`:
              case `dragend`:
              case `dragenter`:
              case `dragexit`:
              case `dragleave`:
              case `dragover`:
              case `dragstart`:
              case `drop`:
                c = qn;
                break;
              case `touchcancel`:
              case `touchend`:
              case `touchmove`:
              case `touchstart`:
                c = or;
                break;
              case oi:
              case si:
              case ci:
                c = Yn;
                break;
              case fi:
                c = sr;
                break;
              case `scroll`:
              case `scrollend`:
                c = Vn;
                break;
              case `wheel`:
                c = cr;
                break;
              case `copy`:
              case `cut`:
              case `paste`:
                c = Xn;
                break;
              case `gotpointercapture`:
              case `lostpointercapture`:
              case `pointercancel`:
              case `pointerdown`:
              case `pointermove`:
              case `pointerout`:
              case `pointerover`:
              case `pointerup`:
                c = ir;
                break;
              case `submit`:
                c = ar;
                break;
              case `toggle`:
              case `beforetoggle`:
                c = lr;
            }
            var d = !!(t & 4),
              f = !d && (e === `scroll` || e === `scrollend`),
              p = d ? (s === null ? null : s + `Capture`) : s;
            d = [];
            for (var m = r, h; m !== null;) {
              var g = m;
              if (
                ((h = g.stateNode),
                (g = g.tag),
                (g !== 5 && g !== 26 && g !== 27) ||
                  h === null ||
                  p === null ||
                  ((g = En(m, p)), g != null && d.push(qf(m, g, h))),
                f)
              )
                break;
              m = m.return;
            }
            0 < d.length &&
              ((s = new c(s, u, null, n, i)),
              o.push({ event: s, listeners: d }));
          }
        }
        if (!(t & 7)) {
          e: {
            if (
              ((c = e === `mouseover` || e === `pointerover`),
              (s = e === `mouseout` || e === `pointerout`),
              c &&
                n !== yn &&
                (u = n.relatedTarget || n.fromElement) &&
                (Pt(u) || u[Et]))
            )
              break e;
            (s || c) &&
              ((u =
                i.window === i
                  ? i
                  : (c = i.ownerDocument)
                    ? c.defaultView || c.parentWindow
                    : window),
              s
                ? ((c = n.relatedTarget || n.toElement),
                  (s = r),
                  (c = c ? Pt(c) : null),
                  c !== null &&
                    ((f = l(c)),
                    (d = c.tag),
                    c !== f || (d !== 5 && d !== 27 && d !== 6)) &&
                    (c = null))
                : ((s = null), (c = r)),
              s !== c &&
                ((d = Kn),
                (g = `onMouseLeave`),
                (p = `onMouseEnter`),
                (m = `mouse`),
                (e === `pointerout` || e === `pointerover`) &&
                  ((d = ir),
                  (g = `onPointerLeave`),
                  (p = `onPointerEnter`),
                  (m = `pointer`)),
                (f = s == null ? u : It(s)),
                (h = c == null ? u : It(c)),
                (u = new d(g, m + `leave`, s, n, i)),
                (u.target = f),
                (u.relatedTarget = h),
                (g = null),
                Pt(i) === r &&
                  ((d = new d(p, m + `enter`, c, n, i)),
                  (d.target = h),
                  (d.relatedTarget = f),
                  (g = d)),
                (f = g),
                (d = s && c ? te(s, c, Yf) : null),
                s !== null && Xf(o, u, s, d, !1),
                c !== null && f !== null && Xf(o, f, c, d, !0)));
          }
          e: {
            if (
              ((s = r ? It(r) : window),
              (c = s.nodeName && s.nodeName.toLowerCase()),
              c === `select` || (c === `input` && s.type === `file`))
            )
              var _ = kr;
            else if (Cr(s)) {
              if (Ar) _ = zr;
              else {
                _ = Lr;
                var v = Ir;
              }
            } else
              ((c = s.nodeName),
                !c ||
                c.toLowerCase() !== `input` ||
                (s.type !== `checkbox` && s.type !== `radio`)
                  ? r && mn(r.elementType) && (_ = kr)
                  : (_ = Rr));
            if (_ && (_ = _(e, r))) {
              wr(o, _, n, i);
              break e;
            }
            v && v(e, s, r);
          }
          switch (((v = r ? It(r) : window), e)) {
            case `focusin`:
              (Cr(v) || v.contentEditable === `true`) &&
                ((Xr = v), (Zr = r), (Qr = null));
              break;
            case `focusout`:
              Qr = Zr = Xr = null;
              break;
            case `mousedown`:
              $r = !0;
              break;
            case `contextmenu`:
            case `mouseup`:
            case `dragend`:
              (($r = !1), ei(o, n, i));
              break;
            case `selectionchange`:
              if (Yr) break;
            case `keydown`:
            case `keyup`:
              ei(o, n, i);
          }
          var y;
          if (dr)
            e: {
              switch (e) {
                case `compositionstart`:
                  var b = `onCompositionStart`;
                  break e;
                case `compositionend`:
                  b = `onCompositionEnd`;
                  break e;
                case `compositionupdate`:
                  b = `onCompositionUpdate`;
                  break e;
              }
              b = void 0;
            }
          else
            yr
              ? _r(e, n) && (b = `onCompositionEnd`)
              : e === `keydown` &&
                n.keyCode === 229 &&
                (b = `onCompositionStart`);
          (b &&
            (mr &&
              n.locale !== `ko` &&
              (yr || b !== `onCompositionStart`
                ? b === `onCompositionEnd` && yr && (y = Nn())
                : ((An = i),
                  (jn = `value` in An ? An.value : An.textContent),
                  (yr = !0))),
            (v = Jf(r, b)),
            0 < v.length &&
              ((b = new Zn(b, e, null, n, i)),
              o.push({ event: b, listeners: v }),
              y ? (b.data = y) : ((y = vr(n)), y !== null && (b.data = y)))),
            (y = pr ? br(e, n) : xr(e, n)) &&
              ((b = Jf(r, `onBeforeInput`)),
              0 < b.length &&
                ((v = new Zn(`onBeforeInput`, `beforeinput`, null, n, i)),
                o.push({ event: v, listeners: b }),
                (v.data = y))),
            If(o, e, r, n, i));
        }
        Vf(o, t);
      });
    }
    function qf(e, t, n) {
      return { instance: e, listener: t, currentTarget: n };
    }
    function Jf(e, t) {
      for (var n = t + `Capture`, r = []; e !== null;) {
        var i = e,
          a = i.stateNode;
        if (
          ((i = i.tag),
          (i !== 5 && i !== 26 && i !== 27) ||
            a === null ||
            ((i = En(e, n)),
            i != null && r.unshift(qf(e, i, a)),
            (i = En(e, t)),
            i != null && r.push(qf(e, i, a))),
          e.tag === 3)
        )
          return r;
        e = e.return;
      }
      return [];
    }
    function Yf(e) {
      if (e === null) return null;
      do e = e.return;
      while (e && e.tag !== 5 && e.tag !== 27);
      return e || null;
    }
    function Xf(e, t, n, r, i) {
      for (var a = t._reactName, o = []; n !== null && n !== r;) {
        var s = n,
          c = s.alternate,
          l = s.stateNode;
        if (((s = s.tag), c !== null && c === r)) break;
        ((s !== 5 && s !== 26 && s !== 27) ||
          l === null ||
          ((c = l),
          i
            ? ((l = En(n, a)), l != null && o.unshift(qf(n, l, c)))
            : i || ((l = En(n, a)), l != null && o.push(qf(n, l, c)))),
          (n = n.return));
      }
      o.length !== 0 && e.push({ event: t, listeners: o });
    }
    var Zf = /\r\n?/g,
      Qf = /\u0000|\uFFFD/g;
    function $f(e) {
      return (typeof e == `string` ? e : `` + e)
        .replace(
          Zf,
          `
`,
        )
        .replace(Qf, ``);
    }
    function ep(e, t) {
      return ((t = $f(t)), $f(e) === t);
    }
    function $(e, t, n, r, i, a) {
      switch (n) {
        case `children`:
          if (typeof r == `string`)
            t === `body` || (t === `textarea` && r === ``) || un(e, r);
          else if (typeof r == `number` || typeof r == `bigint`)
            t !== `body` && un(e, `` + r);
          else return;
          break;
        case `className`:
          Xt(e, `class`, r);
          break;
        case `tabIndex`:
          Xt(e, `tabindex`, r);
          break;
        case `dir`:
        case `role`:
        case `viewBox`:
        case `width`:
        case `height`:
          Xt(e, n, r);
          break;
        case `style`:
          pn(e, r, a);
          return;
        case `data`:
          if (t !== `object`) {
            Xt(e, `data`, r);
            break;
          }
        case `src`:
        case `href`:
          if (
            (r === `` && (t !== `a` || n !== `href`)) ||
            r == null ||
            typeof r == `function` ||
            typeof r == `symbol` ||
            typeof r == `boolean`
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = _n(r)), e.setAttribute(n, r));
          break;
        case `action`:
        case `formAction`:
          if (typeof r == `function`) {
            e.setAttribute(
              n,
              `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`,
            );
            break;
          }
          if (
            (typeof a == `function` &&
              (n === `formAction`
                ? (t !== `input` && $(e, t, `name`, i.name, i, null),
                  $(e, t, `formEncType`, i.formEncType, i, null),
                  $(e, t, `formMethod`, i.formMethod, i, null),
                  $(e, t, `formTarget`, i.formTarget, i, null))
                : ($(e, t, `encType`, i.encType, i, null),
                  $(e, t, `method`, i.method, i, null),
                  $(e, t, `target`, i.target, i, null))),
            r == null || typeof r == `symbol` || typeof r == `boolean`)
          ) {
            e.removeAttribute(n);
            break;
          }
          ((r = _n(r)), e.setAttribute(n, r));
          break;
        case `onClick`:
          r != null && (e.onclick = vn);
          return;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(s(60));
              (a == null ? void 0 : a.__html) !== n && (e.innerHTML = n);
            }
          }
          break;
        case `multiple`:
          e.multiple = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `muted`:
          e.muted = r && typeof r != `function` && typeof r != `symbol`;
          break;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `defaultValue`:
        case `defaultChecked`:
        case `innerHTML`:
        case `ref`:
        case `autoFocus`:
          break;
        case `xlinkHref`:
          if (
            r == null ||
            typeof r == `function` ||
            typeof r == `boolean` ||
            typeof r == `symbol`
          ) {
            e.removeAttribute(`xlink:href`);
            break;
          }
          ((n = _n(r)),
            e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n));
          break;
        case `contentEditable`:
        case `spellCheck`:
        case `draggable`:
        case `value`:
        case `autoReverse`:
        case `externalResourcesRequired`:
        case `focusable`:
        case `preserveAlpha`:
          r != null && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `inert`:
        case `allowFullScreen`:
        case `async`:
        case `autoPlay`:
        case `controls`:
        case `credentialless`:
        case `default`:
        case `defer`:
        case `disabled`:
        case `disablePictureInPicture`:
        case `disableRemotePlayback`:
        case `formNoValidate`:
        case `hidden`:
        case `loop`:
        case `noModule`:
        case `noValidate`:
        case `open`:
        case `playsInline`:
        case `readOnly`:
        case `required`:
        case `reversed`:
        case `scoped`:
        case `seamless`:
        case `itemScope`:
          r && typeof r != `function` && typeof r != `symbol`
            ? e.setAttribute(n, ``)
            : e.removeAttribute(n);
          break;
        case `capture`:
        case `download`:
          !0 === r
            ? e.setAttribute(n, ``)
            : !1 !== r &&
                r != null &&
                typeof r != `function` &&
                typeof r != `symbol`
              ? e.setAttribute(n, r)
              : e.removeAttribute(n);
          break;
        case `cols`:
        case `rows`:
        case `size`:
        case `span`:
          r != null &&
          typeof r != `function` &&
          typeof r != `symbol` &&
          !isNaN(r) &&
          1 <= r
            ? e.setAttribute(n, r)
            : e.removeAttribute(n);
          break;
        case `rowSpan`:
        case `start`:
          r == null ||
          typeof r == `function` ||
          typeof r == `symbol` ||
          isNaN(r)
            ? e.removeAttribute(n)
            : e.setAttribute(n, r);
          break;
        case `popover`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Yt(e, `popover`, r));
          break;
        case `xlinkActuate`:
          Zt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
          break;
        case `xlinkArcrole`:
          Zt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
          break;
        case `xlinkRole`:
          Zt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
          break;
        case `xlinkShow`:
          Zt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
          break;
        case `xlinkTitle`:
          Zt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
          break;
        case `xlinkType`:
          Zt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
          break;
        case `xmlBase`:
          Zt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
          break;
        case `xmlLang`:
          Zt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
          break;
        case `xmlSpace`:
          Zt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
          break;
        case `is`:
          Yt(e, `is`, r);
          break;
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (
            !(2 < n.length) ||
            (n[0] !== `o` && n[0] !== `O`) ||
            (n[1] !== `n` && n[1] !== `N`)
          )
            ((n = hn.get(n) || n), Yt(e, n, r));
          else return;
      }
      L = !0;
    }
    function tp(e, t, n, r, i, a) {
      switch (n) {
        case `style`:
          pn(e, r, a);
          return;
        case `dangerouslySetInnerHTML`:
          if (r != null) {
            if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
            if (((n = r.__html), n != null)) {
              if (i.children != null) throw Error(s(60));
              (a == null ? void 0 : a.__html) !== n && (e.innerHTML = n);
            }
          }
          break;
        case `children`:
          if (typeof r == `string`) un(e, r);
          else if (typeof r == `number` || typeof r == `bigint`) un(e, `` + r);
          else return;
          break;
        case `onScroll`:
          r != null && Q(`scroll`, e);
          return;
        case `onScrollEnd`:
          r != null && Q(`scrollend`, e);
          return;
        case `onClick`:
          r != null && (e.onclick = vn);
          return;
        case `suppressContentEditableWarning`:
        case `suppressHydrationWarning`:
        case `innerHTML`:
        case `ref`:
        case `innerText`:
        case `textContent`:
          return;
        default:
          if (!Vt.hasOwnProperty(n))
            e: {
              if (
                n[0] === `o` &&
                n[1] === `n` &&
                ((i = n.endsWith(`Capture`)),
                (a = n.slice(2, i ? n.length - 7 : void 0)),
                (t = e[Tt] || null),
                (t = t == null ? null : t[n]),
                typeof t == `function` && e.removeEventListener(a, t, i),
                typeof r == `function`)
              ) {
                (typeof t != `function` &&
                  t !== null &&
                  (n in e
                    ? (e[n] = null)
                    : e.hasAttribute(n) && e.removeAttribute(n)),
                  e.addEventListener(a, r, i));
                break e;
              }
              ((L = !0),
                n in e
                  ? (e[n] = r)
                  : !0 === r
                    ? e.setAttribute(n, ``)
                    : Yt(e, n, r));
            }
          return;
      }
      L = !0;
    }
    function np(e, t, n) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `img`:
          (Q(`error`, e), Q(`load`, e));
          var r = !1,
            i = !1,
            a;
          for (a in n)
            if (n.hasOwnProperty(a)) {
              var o = n[a];
              if (o != null)
                switch (a) {
                  case `src`:
                    r = !0;
                    break;
                  case `srcSet`:
                    i = !0;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    throw Error(s(137, t));
                  default:
                    $(e, t, a, o, n, null);
                }
            }
          (i && $(e, t, `srcSet`, n.srcSet, n, null),
            r && $(e, t, `src`, n.src, n, null));
          return;
        case `input`:
          Q(`invalid`, e);
          var c = (a = o = i = null),
            l = null,
            u = null;
          for (r in n)
            if (n.hasOwnProperty(r)) {
              var d = n[r];
              if (d != null)
                switch (r) {
                  case `name`:
                    i = d;
                    break;
                  case `type`:
                    o = d;
                    break;
                  case `checked`:
                    l = d;
                    break;
                  case `defaultChecked`:
                    u = d;
                    break;
                  case `value`:
                    a = d;
                    break;
                  case `defaultValue`:
                    c = d;
                    break;
                  case `children`:
                  case `dangerouslySetInnerHTML`:
                    if (d != null) throw Error(s(137, t));
                    break;
                  default:
                    $(e, t, r, d, n, null);
                }
            }
          sn(e, a, c, l, u, o, i, !1);
          return;
        case `select`:
          for (i in (Q(`invalid`, e), (r = o = a = null), n))
            if (n.hasOwnProperty(i) && ((c = n[i]), c != null))
              switch (i) {
                case `value`:
                  a = c;
                  break;
                case `defaultValue`:
                  o = c;
                  break;
                case `multiple`:
                  r = c;
                default:
                  $(e, t, i, c, n, null);
              }
          ((t = a),
            (n = o),
            (e.multiple = !!r),
            t == null ? n != null && R(e, !!r, n, !0) : R(e, !!r, t, !1));
          return;
        case `textarea`:
          for (o in (Q(`invalid`, e), (a = i = r = null), n))
            if (n.hasOwnProperty(o) && ((c = n[o]), c != null))
              switch (o) {
                case `value`:
                  r = c;
                  break;
                case `defaultValue`:
                  i = c;
                  break;
                case `children`:
                  a = c;
                  break;
                case `dangerouslySetInnerHTML`:
                  if (c != null) throw Error(s(91));
                  break;
                default:
                  $(e, t, o, c, n, null);
              }
          ln(e, r, i, a);
          return;
        case `option`:
          for (l in n)
            n.hasOwnProperty(l) &&
              ((r = n[l]), r != null) &&
              (l === `selected`
                ? (e.selected =
                    r && typeof r != `function` && typeof r != `symbol`)
                : $(e, t, l, r, n, null));
          return;
        case `dialog`:
          (Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e));
          break;
        case `iframe`:
        case `object`:
          Q(`load`, e);
          break;
        case `video`:
        case `audio`:
          for (r = 0; r < zf.length; r++) Q(zf[r], e);
          break;
        case `image`:
          (Q(`error`, e), Q(`load`, e));
          break;
        case `details`:
          Q(`toggle`, e);
          break;
        case `embed`:
        case `source`:
        case `link`:
          (Q(`error`, e), Q(`load`, e));
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (u in n)
            if (n.hasOwnProperty(u) && ((r = n[u]), r != null))
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  throw Error(s(137, t));
                default:
                  $(e, t, u, r, n, null);
              }
          return;
        default:
          if (mn(t)) {
            for (d in n)
              n.hasOwnProperty(d) &&
                ((r = n[d]), r !== void 0 && tp(e, t, d, r, n, void 0));
            return;
          }
      }
      for (c in n)
        n.hasOwnProperty(c) &&
          ((r = n[c]), r != null && $(e, t, c, r, n, null));
    }
    var rp = {};
    function ip(e, t, n, r) {
      switch (t) {
        case `div`:
        case `span`:
        case `svg`:
        case `path`:
        case `a`:
        case `g`:
        case `p`:
        case `li`:
          break;
        case `input`:
          var i = null,
            a = null,
            o = null,
            c = null,
            l = null,
            u = null,
            d = null;
          for (m in n) {
            var f = n[m];
            if (n.hasOwnProperty(m) && f != null)
              switch (m) {
                case `checked`:
                case `value`:
                  break;
                case `defaultValue`:
                  l = f;
                default:
                  r.hasOwnProperty(m) || $(e, t, m, null, r, f);
              }
          }
          for (var p in r) {
            var m = r[p];
            if (((f = n[p]), r.hasOwnProperty(p) && (m != null || f != null)))
              switch (p) {
                case `type`:
                  (m !== f && (L = !0), (a = m));
                  break;
                case `name`:
                  (m !== f && (L = !0), (i = m));
                  break;
                case `checked`:
                  (m !== f && (L = !0), (u = m));
                  break;
                case `defaultChecked`:
                  (m !== f && (L = !0), (d = m));
                  break;
                case `value`:
                  (m !== f && (L = !0), (o = m));
                  break;
                case `defaultValue`:
                  (m !== f && (L = !0), (c = m));
                  break;
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (m != null) throw Error(s(137, t));
                  break;
                default:
                  m !== f && $(e, t, p, m, r, f);
              }
          }
          on(e, o, c, l, u, d, a, i);
          return;
        case `select`:
          for (a in ((m = o = c = p = null), n))
            if (((l = n[a]), n.hasOwnProperty(a) && l != null))
              switch (a) {
                case `value`:
                  break;
                case `multiple`:
                  m = l;
                default:
                  r.hasOwnProperty(a) || $(e, t, a, null, r, l);
              }
          for (i in r)
            if (
              ((a = r[i]),
              (l = n[i]),
              r.hasOwnProperty(i) && (a != null || l != null))
            )
              switch (i) {
                case `value`:
                  (a !== l && (L = !0), (p = a));
                  break;
                case `defaultValue`:
                  (a !== l && (L = !0), (c = a));
                  break;
                case `multiple`:
                  (a !== l && (L = !0), (o = a));
                default:
                  a !== l && $(e, t, i, a, r, l);
              }
          ((t = c),
            (n = o),
            (r = m),
            p == null
              ? !!r != !!n &&
                (t == null ? R(e, !!n, n ? [] : ``, !1) : R(e, !!n, t, !0))
              : R(e, !!n, p, !1));
          return;
        case `textarea`:
          for (c in ((m = p = null), n))
            if (
              ((i = n[c]),
              n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c))
            )
              switch (c) {
                case `value`:
                case `children`:
                  break;
                default:
                  $(e, t, c, null, r, i);
              }
          for (o in r)
            if (
              ((i = r[o]),
              (a = n[o]),
              r.hasOwnProperty(o) && (i != null || a != null))
            )
              switch (o) {
                case `value`:
                  (i !== a && (L = !0), (p = i));
                  break;
                case `defaultValue`:
                  (i !== a && (L = !0), (m = i));
                  break;
                case `children`:
                  break;
                case `dangerouslySetInnerHTML`:
                  if (i != null) throw Error(s(91));
                  break;
                default:
                  i !== a && $(e, t, o, i, r, a);
              }
          z(e, p, m);
          return;
        case `option`:
          for (var h in n)
            ((p = n[h]),
              n.hasOwnProperty(h) &&
                p != null &&
                !r.hasOwnProperty(h) &&
                (h === `selected`
                  ? (e.selected = !1)
                  : $(e, t, h, null, r, p)));
          for (l in r)
            ((p = r[l]),
              (m = n[l]),
              r.hasOwnProperty(l) &&
                p !== m &&
                (p != null || m != null) &&
                (l === `selected`
                  ? (p !== m && (L = !0),
                    (e.selected =
                      p && typeof p != `function` && typeof p != `symbol`))
                  : $(e, t, l, p, r, m)));
          return;
        case `img`:
        case `link`:
        case `area`:
        case `base`:
        case `br`:
        case `col`:
        case `embed`:
        case `hr`:
        case `keygen`:
        case `meta`:
        case `param`:
        case `source`:
        case `track`:
        case `wbr`:
        case `menuitem`:
          for (var g in n)
            ((p = n[g]),
              n.hasOwnProperty(g) &&
                p != null &&
                !r.hasOwnProperty(g) &&
                $(e, t, g, null, r, p));
          for (u in r)
            if (
              ((p = r[u]),
              (m = n[u]),
              r.hasOwnProperty(u) && p !== m && (p != null || m != null))
            )
              switch (u) {
                case `children`:
                case `dangerouslySetInnerHTML`:
                  if (p != null) throw Error(s(137, t));
                  break;
                default:
                  $(e, t, u, p, r, m);
              }
          return;
        default:
          if (mn(t)) {
            for (var _ in n)
              ((p = n[_]),
                n.hasOwnProperty(_) &&
                  p !== void 0 &&
                  !r.hasOwnProperty(_) &&
                  tp(e, t, _, void 0, r, p));
            for (d in r)
              ((p = r[d]),
                (m = n[d]),
                !r.hasOwnProperty(d) ||
                  p === m ||
                  (p === void 0 && m === void 0) ||
                  tp(e, t, d, p, r, m));
            return;
          }
      }
      for (var v in n)
        ((p = n[v]),
          n.hasOwnProperty(v) &&
            p != null &&
            !r.hasOwnProperty(v) &&
            $(e, t, v, null, r, p));
      for (f in r)
        ((p = r[f]),
          (m = n[f]),
          !r.hasOwnProperty(f) ||
            p === m ||
            (p == null && m == null) ||
            $(e, t, f, p, r, m));
    }
    function ap(e) {
      switch (e) {
        case `css`:
        case `script`:
        case `font`:
        case `img`:
        case `image`:
        case `input`:
        case `link`:
          return !0;
        default:
          return !1;
      }
    }
    function op() {
      if (typeof performance.getEntriesByType == `function`) {
        for (
          var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0;
          r < n.length;
          r++
        ) {
          var i = n[r],
            a = i.transferSize,
            o = i.initiatorType,
            s = i.duration;
          if (a && s && ap(o)) {
            for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
              var c = n[r],
                l = c.startTime;
              if (l > s) break;
              var u = c.transferSize,
                d = c.initiatorType;
              u &&
                ap(d) &&
                ((c = c.responseEnd),
                (o += u * (c < s ? 1 : (s - l) / (c - l))));
            }
            if ((--r, (t += (8 * (a + o)) / (i.duration / 1e3)), e++, 10 < e))
              break;
          }
        }
        if (0 < e) return t / e / 1e6;
      }
      return navigator.connection &&
        ((e = navigator.connection.downlink), typeof e == `number`)
        ? e
        : 5;
    }
    var sp = null,
      cp = null;
    function lp(e) {
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    function up(e) {
      switch (e) {
        case `http://www.w3.org/2000/svg`:
          return 1;
        case `http://www.w3.org/1998/Math/MathML`:
          return 2;
        default:
          return 0;
      }
    }
    function dp(e, t) {
      if (e === 0)
        switch (t) {
          case `svg`:
            return 1;
          case `math`:
            return 2;
          default:
            return 0;
        }
      return e === 1 && t === `foreignObject` ? 0 : e;
    }
    function fp(e, t, n, r) {
      return (
        (n = lp(n).createElement(e)),
        (n[wt] = r),
        (n[Tt] = t),
        np(n, e, t),
        Rt(n),
        n
      );
    }
    function pp(e, t) {
      return (
        e === `textarea` ||
        e === `noscript` ||
        typeof t.children == `string` ||
        typeof t.children == `number` ||
        typeof t.children == `bigint` ||
        (typeof t.dangerouslySetInnerHTML == `object` &&
          t.dangerouslySetInnerHTML !== null &&
          t.dangerouslySetInnerHTML.__html != null)
      );
    }
    var mp = null;
    function hp() {
      var e = window.event;
      return e && e.type === `popstate`
        ? e !== mp && ((mp = e), !0)
        : ((mp = null), !1);
    }
    var gp = typeof setTimeout == `function` ? setTimeout : void 0,
      _p = typeof clearTimeout == `function` ? clearTimeout : void 0,
      vp = typeof Promise == `function` ? Promise : void 0,
      yp =
        typeof requestAnimationFrame == `function` ? requestAnimationFrame : gp,
      bp =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : vp === void 0
            ? gp
            : function (e) {
                return vp.resolve(null).then(e).catch(xp);
              };
    function xp(e) {
      setTimeout(function () {
        throw e;
      });
    }
    function Sp(e) {
      return e === `head`;
    }
    function Cp(e, t) {
      var n = t,
        r = 0;
      do {
        var i = n.nextSibling;
        if ((e.removeChild(n), i && i.nodeType === 8)) {
          if (((n = i.data), n === `/$` || n === `/&`)) {
            if (r === 0) {
              (e.removeChild(i), Hh(t));
              return;
            }
            r--;
          } else if (
            n === `$` ||
            n === `$?` ||
            n === `$~` ||
            n === `$!` ||
            n === `&`
          )
            r++;
          else if (n === `html`) _m(e.ownerDocument.documentElement);
          else if (n === `head`) {
            ((n = e.ownerDocument.head), _m(n));
            for (var a = n.firstChild; a;) {
              var o = a.nextSibling,
                s = a.nodeName;
              (a[jt] ||
                s === `SCRIPT` ||
                s === `STYLE` ||
                (s === `LINK` && a.rel.toLowerCase() === `stylesheet`) ||
                n.removeChild(a),
                (a = o));
            }
          } else n === `body` && _m(e.ownerDocument.body);
        }
        n = i;
      } while (n);
      Hh(t);
    }
    function wp(e, t) {
      var n = e;
      e = 0;
      do {
        var r = n.nextSibling;
        if (
          (n.nodeType === 1
            ? t
              ? ((n._stashedDisplay = n.style.display),
                (n.style.display = `none`))
              : ((n.style.display = n._stashedDisplay || ``),
                n.getAttribute(`style`) === `` && n.removeAttribute(`style`))
            : n.nodeType === 3 &&
              (t
                ? ((n._stashedText = n.nodeValue), (n.nodeValue = ``))
                : (n.nodeValue = n._stashedText || ``)),
          r && r.nodeType === 8)
        ) {
          if (((n = r.data), n === `/$`)) {
            if (e === 0) break;
            e--;
          } else (n !== `$` && n !== `$?` && n !== `$~` && n !== `$!`) || e++;
        }
        n = r;
      } while (n);
    }
    function Tp(e, t, n) {
      if (
        ((t = CSS.escape(t) === t ? t : `r-` + btoa(t).replace(/=/g, ``)),
        (e.style.viewTransitionName = t),
        n != null && (e.style.viewTransitionClass = n),
        (n = getComputedStyle(e)),
        n.display === `inline`)
      ) {
        if (((t = e.getClientRects()), t.length === 1)) var r = 1;
        else
          for (var i = (r = 0); i < t.length; i++) {
            var a = t[i];
            0 < a.width && 0 < a.height && r++;
          }
        r === 1 &&
          ((e = e.style),
          (e.display = t.length === 1 ? `inline-block` : `block`),
          (e.marginTop = `-` + n.paddingTop),
          (e.marginBottom = `-` + n.paddingBottom));
      }
    }
    function Ep(e, t) {
      ((e = e.style), (t = t.style));
      var n =
        t == null
          ? null
          : t.hasOwnProperty(`viewTransitionName`)
            ? t.viewTransitionName
            : t.hasOwnProperty(`view-transition-name`)
              ? t[`view-transition-name`]
              : null;
      ((e.viewTransitionName =
        n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        (n =
          t == null
            ? null
            : t.hasOwnProperty(`viewTransitionClass`)
              ? t.viewTransitionClass
              : t.hasOwnProperty(`view-transition-class`)
                ? t[`view-transition-class`]
                : null),
        (e.viewTransitionClass =
          n == null || typeof n == `boolean` ? `` : (`` + n).trim()),
        e.display === `inline-block` &&
          (t == null
            ? (e.display = e.margin = ``)
            : ((n = t.display),
              (e.display = n == null || typeof n == `boolean` ? `` : n),
              (n = t.margin),
              n == null
                ? ((n = t.hasOwnProperty(`marginTop`)
                    ? t.marginTop
                    : t[`margin-top`]),
                  (e.marginTop = n == null || typeof n == `boolean` ? `` : n),
                  (t = t.hasOwnProperty(`marginBottom`)
                    ? t.marginBottom
                    : t[`margin-bottom`]),
                  (e.marginBottom =
                    t == null || typeof t == `boolean` ? `` : t))
                : (e.margin = n))));
    }
    function Dp(e, t, n) {
      return (
        (n = n.ownerDocument.defaultView),
        {
          rect: e,
          abs: t.position === `absolute` || t.position === `fixed`,
          clip:
            t.clipPath !== `none` ||
            t.overflow !== `visible` ||
            t.filter !== `none` ||
            t.mask !== `none` ||
            t.mask !== `none` ||
            t.borderRadius !== `0px`,
          view:
            0 <= e.bottom &&
            0 <= e.right &&
            e.top <= n.innerHeight &&
            e.left <= n.innerWidth,
        }
      );
    }
    function Op(e) {
      return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
    }
    function kp(e) {
      var t = e.getBoundingClientRect();
      t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
      var n = getComputedStyle(e);
      return Dp(t, n, e);
    }
    function Ap(e) {
      return e.documentElement.clientHeight;
    }
    function jp(e) {
      (this.addEventListener(`load`, e), this.addEventListener(`error`, e));
    }
    function Mp(e, t, n, r, i, a, o, s, c) {
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      try {
        var u = l.startViewTransition({
          update: function () {
            var t = l.defaultView,
              n = t.navigation && t.navigation.transition,
              o = l.fonts.status;
            r();
            var s = [];
            if (
              (o === `loaded` &&
                (Ap(l), l.fonts.status === `loading` && s.push(l.fonts.ready)),
              (o = s.length),
              e !== null)
            )
              for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
                var f = c[d];
                if (!f.complete) {
                  var p = f.getBoundingClientRect();
                  if (
                    0 < p.bottom &&
                    0 < p.right &&
                    p.top < t.innerHeight &&
                    p.left < t.innerWidth
                  ) {
                    if (((u += Xm(f)), u > $m)) {
                      s.length = o;
                      break;
                    }
                    ((f = new Promise(jp.bind(f))), s.push(f));
                  }
                }
              }
            if (0 < s.length)
              return (
                (t = Promise.race([
                  Promise.all(s),
                  new Promise(function (e) {
                    return setTimeout(e, 500);
                  }),
                ]).then(i, i)),
                (n ? Promise.allSettled([n.finished, t]) : t).then(a, a)
              );
            if ((i(), n)) return n.finished.then(a, a);
            a();
          },
          types: n,
        });
        l.__reactViewTransition = u;
        var d = [];
        return (
          u.ready.then(
            function () {
              for (
                var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0;
                t < e.length;
                t++
              ) {
                var n = e[t],
                  r = n.effect,
                  i = r.pseudoElement;
                if (i != null && i.startsWith(`::view-transition`)) {
                  (d.push(n), (n = r.getKeyframes()));
                  for (var a = (i = void 0), s = !0, c = 0; c < n.length; c++) {
                    var u = n[c],
                      f = u.width;
                    if (i === void 0) i = f;
                    else if (i !== f) {
                      s = !1;
                      break;
                    }
                    if (((f = u.height), a === void 0)) a = f;
                    else if (a !== f) {
                      s = !1;
                      break;
                    }
                    (delete u.width,
                      delete u.height,
                      u.transform === `none` && delete u.transform);
                  }
                  s &&
                    i !== void 0 &&
                    a !== void 0 &&
                    (r.setKeyframes(n),
                    (s = getComputedStyle(r.target, r.pseudoElement)),
                    s.width !== i || s.height !== a) &&
                    ((s = n[0]),
                    (s.width = i),
                    (s.height = a),
                    (s = n[n.length - 1]),
                    (s.width = i),
                    (s.height = a),
                    r.setKeyframes(n));
                }
              }
              o();
            },
            function (e) {
              l.__reactViewTransition === u && (l.__reactViewTransition = null);
              try {
                if (typeof e == `object` && e)
                  switch (e.name) {
                    case `InvalidStateError`:
                      (e.message ===
                        `View transition was skipped because document visibility state is hidden.` ||
                        e.message ===
                          `Skipping view transition because document visibility state has become hidden.` ||
                        e.message ===
                          `Skipping view transition because viewport size changed.` ||
                        e.message ===
                          `Transition was aborted because of invalid state`) &&
                        (e = null);
                  }
                e !== null && c(e);
              } finally {
                (r(), i(), o());
              }
            },
          ),
          u.finished.finally(function () {
            for (var e = 0; e < d.length; e++) d[e].cancel();
            (l.__reactViewTransition === u && (l.__reactViewTransition = null),
              s());
          }),
          u
        );
      } catch {
        return (r(), i(), o(), null);
      }
    }
    function Np(e, t) {
      ((this._scope = document.documentElement),
        (this._selector = `::view-transition-` + e + `(` + t + `)`));
    }
    ((Np.prototype.animate = function (e, t) {
      return (
        (t = typeof t == `number` ? { duration: t } : T({}, t)),
        (t.pseudoElement = this._selector),
        this._scope.animate(e, t)
      );
    }),
      (Np.prototype.getAnimations = function () {
        for (
          var e = this._scope,
            t = this._selector,
            n = e.getAnimations({ subtree: !0 }),
            r = [],
            i = 0;
          i < n.length;
          i++
        ) {
          var a = n[i].effect;
          a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
        }
        return r;
      }),
      (Np.prototype.getComputedStyle = function () {
        return getComputedStyle(this._scope, this._selector);
      }));
    function Pp(e) {
      return {
        name: e,
        group: new Np(`group`, e),
        imagePair: new Np(`image-pair`, e),
        old: new Np(`old`, e),
        new: new Np(`new`, e),
      };
    }
    function Fp(e) {
      ((this._fragmentFiber = e),
        (this._observers = this._eventListeners = null));
    }
    Fp.prototype.addEventListener = function (e, t, n) {
      var r = null,
        i = null;
      if (!(
        n != null &&
        typeof n != `boolean` &&
        ((r = n.signal || null), r !== null && r.aborted)
      )) {
        this._eventListeners === null && (this._eventListeners = []);
        var a = this._eventListeners;
        if (Bp(a, e, t, n) === -1) {
          var o = this,
            s = t;
          (n != null &&
            typeof n != `boolean` &&
            !0 === n.once &&
            (s = function (r) {
              (o.removeEventListener(e, t, n),
                typeof t == `function` ? t.call(this, r) : t.handleEvent(r));
            }),
            r !== null &&
              ((i = o.removeEventListener.bind(o, e, t, n)),
              r.addEventListener(`abort`, i, { once: !0 }),
              (i = r.removeEventListener.bind(r, `abort`, i))),
            (r = Rp(n)),
            a.push({
              type: e,
              listener: t,
              optionsOrUseCapture: n,
              attachedListener: s,
              cleanup: i,
            }),
            h(this._fragmentFiber.child, !1, Ip, e, s, r));
        }
        this._eventListeners = a;
      }
    };
    function Ip(e, t, n, r) {
      return (b(e).addEventListener(t, n, r), !1);
    }
    Fp.prototype.removeEventListener = function (e, t, n) {
      var r = this._eventListeners;
      if (r !== null && ((t = Bp(r, e, t, n)), t !== -1)) {
        var i = r[t];
        n = i.attachedListener;
        var a = i.cleanup;
        ((i = Rp(i.optionsOrUseCapture)),
          h(this._fragmentFiber.child, !1, Lp, e, n, i),
          r.splice(t, 1),
          a !== null && a());
      }
    };
    function Lp(e, t, n, r) {
      return (b(e).removeEventListener(t, n, r), !1);
    }
    function Rp(e) {
      return e != null &&
        typeof e != `boolean` &&
        (!0 === e.once || e.signal instanceof AbortSignal)
        ? { capture: e.capture, passive: e.passive }
        : e;
    }
    function zp(e) {
      return e == null
        ? `c=0`
        : typeof e == `boolean`
          ? `c=` + (e ? `1` : `0`)
          : `c=` + (e.capture ? `1` : `0`);
    }
    function Bp(e, t, n, r) {
      if (e.length === 0) return -1;
      r = zp(r);
      for (var i = 0; i < e.length; i++) {
        var a = e[i];
        if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r)
          return i;
      }
      return -1;
    }
    ((Fp.prototype.dispatchEvent = function (e) {
      var t = g(this._fragmentFiber);
      if (t === null) return !0;
      t = b(t);
      var n = this._eventListeners;
      if ((n !== null && 0 < n.length) || !e.bubbles) {
        var r =
          t.nodeType === 9 ? t.createComment(``) : document.createTextNode(``);
        if (n)
          for (var i = 0; i < n.length; i++) {
            var a = n[i];
            r.addEventListener(
              a.type,
              a.attachedListener,
              Rp(a.optionsOrUseCapture),
            );
          }
        if ((t.appendChild(r), (e = r.dispatchEvent(e)), n))
          for (i = 0; i < n.length; i++)
            ((a = n[i]),
              r.removeEventListener(
                a.type,
                a.attachedListener,
                Rp(a.optionsOrUseCapture),
              ));
        return (t.removeChild(r), e);
      }
      return t.dispatchEvent(e);
    }),
      (Fp.prototype.focus = function (e) {
        h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
      }));
    function Vp(e, t) {
      return e.tag !== 6 && ((e = b(e)), pm(e, t));
    }
    Fp.prototype.focusLast = function (e) {
      var t = [];
      h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
      for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
    };
    function Hp(e, t) {
      return (t.push(e), !1);
    }
    Fp.prototype.blur = function () {
      var e = g(this._fragmentFiber);
      e !== null &&
        ((e = b(e)),
        (e = lp(e).activeElement),
        e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
    };
    function Up(e, t) {
      return (
        e.tag !== 6 &&
        ((e = b(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1)
      );
    }
    Fp.prototype.observeUsing = function (e) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(e),
        h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0));
    };
    function Wp(e, t) {
      return (e.tag === 6 || ((e = b(e)), t.observe(e)), !1);
    }
    Fp.prototype.unobserveUsing = function (e) {
      var t = this._observers;
      if (t !== null && t.has(e)) {
        (t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0));
        for (var n = (t = 0); n < Kp.length; n++) {
          var r = Kp[n];
          r.fragmentInstance === this && r.observer === e
            ? e.unobserve(r.instance)
            : (Kp[t++] = r);
        }
        Kp.length = t;
      }
    };
    function Gp(e, t) {
      return (e.tag === 6 || ((e = b(e)), t.unobserve(e)), !1);
    }
    var Kp = [],
      qp = !1;
    function Jp(e, t, n) {
      (Kp.push({ fragmentInstance: e, observer: t, instance: n }),
        qp ||
          ((qp = !0),
          mm(function () {
            qp = !1;
            var e = Kp;
            Kp = [];
            for (var t = 0; t < e.length; t++) {
              var n = e[t];
              n.observer.unobserve(n.instance);
            }
          })));
    }
    Fp.prototype.getClientRects = function () {
      var e = [];
      return (h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e);
    };
    function Yp(e, t) {
      if (e.tag === 6) {
        e = e.stateNode;
        var n = e.ownerDocument.createRange();
        (n.selectNodeContents(e), t.push.apply(t, n.getClientRects()));
      } else ((e = b(e)), t.push.apply(t, e.getClientRects()));
      return !1;
    }
    ((Fp.prototype.getRootNode = function (e) {
      var t = g(this._fragmentFiber);
      return t === null ? this : b(t).getRootNode(e);
    }),
      (Fp.prototype.compareDocumentPosition = function (e) {
        var t = g(this._fragmentFiber);
        if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        var n = [];
        h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
        var r = b(t);
        if (n.length === 0) {
          if (((n = r), _(this._fragmentFiber))) {
            e: {
              for (t = this._fragmentFiber.return; t !== null;) {
                if (t.tag === 4) {
                  t = t.stateNode.containerInfo;
                  break e;
                }
                if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
                t = t.return;
              }
              t = null;
            }
            t != null && (n = t);
          }
          t = this._fragmentFiber;
          var i = (r = n.compareDocumentPosition(e));
          return (
            n === e
              ? (i = Node.DOCUMENT_POSITION_CONTAINS)
              : r & Node.DOCUMENT_POSITION_CONTAINED_BY &&
                ((n = v(t)[1]),
                n === null
                  ? (i = Node.DOCUMENT_POSITION_PRECEDING)
                  : ((e = b(n).compareDocumentPosition(e)),
                    (i =
                      e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                        ? Node.DOCUMENT_POSITION_FOLLOWING
                        : Node.DOCUMENT_POSITION_PRECEDING))),
            (i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
          );
        }
        ((t = b(n[0])), (i = b(n[n.length - 1])));
        var a = _(this._fragmentFiber) ? t.parentElement : r;
        if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
        ((r =
          a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
          (a =
            a.compareDocumentPosition(i) &
            Node.DOCUMENT_POSITION_CONTAINED_BY));
        var o = t.compareDocumentPosition(e),
          s = i.compareDocumentPosition(e),
          c =
            o & Node.DOCUMENT_POSITION_CONTAINED_BY ||
            s & Node.DOCUMENT_POSITION_CONTAINED_BY;
        return (
          (s =
            r &&
            a &&
            o & Node.DOCUMENT_POSITION_FOLLOWING &&
            s & Node.DOCUMENT_POSITION_PRECEDING),
          (t =
            (r && t === e) || (a && i === e) || c || s
              ? Node.DOCUMENT_POSITION_CONTAINED_BY
              : (!r && t === e) || (!a && i === e)
                ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
                : o),
          t & Node.DOCUMENT_POSITION_DISCONNECTED ||
          t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
          Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e)
            ? t
            : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
        );
      }));
    function Xp(e, t, n, r, i) {
      var a = Pt(i);
      if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((n = !!a))
          e: {
            for (; a !== null;) {
              if (a.tag === 7 && (a === t || a.alternate === t)) {
                n = !0;
                break e;
              }
              a = a.return;
            }
            n = !1;
          }
        return n;
      }
      if (e & Node.DOCUMENT_POSITION_CONTAINS) {
        if (a === null)
          return (
            (a = i.ownerDocument),
            i === a || i === a.documentElement || i === a.body
          );
        e: {
          for (a = t, t = g(t); a !== null;) {
            if (!(
              (a.tag !== 5 && a.tag !== 3 && a.tag !== 27) ||
              (a !== t && a.alternate !== t)
            )) {
              a = !0;
              break e;
            }
            a = a.return;
          }
          a = !1;
        }
        return a;
      }
      return e & Node.DOCUMENT_POSITION_PRECEDING
        ? ((t = !!a) &&
            !(t = a === n) &&
            ((t = te(n, a, w)),
            t === null
              ? (t = !1)
              : (h(t, !0, ee, a, n), (a = x), (x = null), (t = a !== null))),
          t)
        : e & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((t = !!a) &&
              !(t = a === r) &&
              ((t = te(r, a, w)),
              t === null
                ? (t = !1)
                : (h(t, !0, C, a, r),
                  (a = x),
                  (S = x = null),
                  (t = a !== null))),
            t)
          : !1;
    }
    function Zp(e, t) {
      var n = e.ownerDocument.createRange();
      (n.selectNodeContents(e),
        (e = n.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + e.left,
          t
            ? window.scrollY + e.top
            : window.scrollY + e.bottom - window.innerHeight,
        ));
    }
    Fp.prototype.scrollIntoView = function (e) {
      if (typeof e == `object`) throw Error(s(566));
      var t = [];
      h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
      var n = !1 !== e;
      if (t.length === 0) {
        var r = v(this._fragmentFiber);
        if (
          ((r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1]),
          r === null)
        )
          return;
        if (r.tag === 6) {
          ((e = b(r)), Zp(e, n));
          return;
        }
        if (((r = b(r)), r.nodeType !== 9)) {
          if (r.nodeType === 11) {
            ((n = `host` in r ? r.host : null),
              n !== null && n.scrollIntoView(e));
            return;
          }
          r.scrollIntoView(e);
        }
      }
      for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
        var i = t[r];
        (i.tag === 6 ? ((i = b(i)), Zp(i, n)) : b(i).scrollIntoView(e),
          (r += n ? -1 : 1));
      }
    };
    function Qp(e, t) {
      return ((e = b(e)), $p(e, t), !1);
    }
    function $p(e, t) {
      (e.reactFragments ?? (e.reactFragments = new Set()),
        e.reactFragments.add(t));
    }
    function em(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.addEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            for (var r = 0, i = 0; i < Kp.length; i++) {
              var a = Kp[i];
              (a.fragmentInstance !== t ||
                a.observer !== n ||
                a.instance !== e) &&
                (Kp[r++] = a);
            }
            ((Kp.length = r), n.observe(e));
          }),
        $p(e, t));
    }
    function tm(e, t) {
      var n = t._eventListeners;
      if (n !== null)
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          e.removeEventListener(
            i.type,
            i.attachedListener,
            Rp(i.optionsOrUseCapture),
          );
        }
      e.nodeType !== 3 &&
        ((n = t._observers),
        n !== null &&
          n.forEach(function (n) {
            typeof n.rootMargin == `string` ? Jp(t, n, e) : n.unobserve(e);
          }),
        e.reactFragments != null && e.reactFragments.delete(t));
    }
    function nm(e) {
      var t = e.firstChild;
      for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
        var n = t;
        switch (((t = t.nextSibling), n.nodeName)) {
          case `HTML`:
          case `HEAD`:
          case `BODY`:
            (nm(n), Nt(n));
            continue;
          case `SCRIPT`:
          case `STYLE`:
            continue;
          case `LINK`:
            if (n.rel.toLowerCase() === `stylesheet`) continue;
        }
        e.removeChild(n);
      }
    }
    function rm(e, t, n, r) {
      for (; e.nodeType === 1;) {
        var i = n;
        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
          if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
        } else if (!r) {
          if (t === `input` && e.type === `hidden`) {
            var a = i.name == null ? null : `` + i.name;
            if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
          } else return e;
        } else if (!e[jt])
          switch (t) {
            case `meta`:
              if (!e.hasAttribute(`itemprop`)) break;
              return e;
            case `link`:
              if (
                ((a = e.getAttribute(`rel`)),
                (a === `stylesheet` && e.hasAttribute(`data-precedence`)) ||
                  a !== i.rel ||
                  e.getAttribute(`href`) !==
                    (i.href == null || i.href === `` ? null : i.href) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin) ||
                  e.getAttribute(`title`) !==
                    (i.title == null ? null : i.title))
              )
                break;
              return e;
            case `style`:
              if (e.hasAttribute(`data-precedence`)) break;
              return e;
            case `script`:
              if (
                ((a = e.getAttribute(`src`)),
                (a !== (i.src == null ? null : i.src) ||
                  e.getAttribute(`type`) !== (i.type == null ? null : i.type) ||
                  e.getAttribute(`crossorigin`) !==
                    (i.crossOrigin == null ? null : i.crossOrigin)) &&
                  a &&
                  e.hasAttribute(`async`) &&
                  !e.hasAttribute(`itemprop`))
              )
                break;
              return e;
            default:
              return e;
          }
        if (((e = lm(e.nextSibling)), e === null)) break;
      }
      return null;
    }
    function im(e, t, n) {
      if (t === ``) return null;
      for (; e.nodeType !== 3;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !n) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function am(e, t) {
      for (; e.nodeType !== 8;)
        if (
          ((e.nodeType !== 1 ||
            e.nodeName !== `INPUT` ||
            e.type !== `hidden`) &&
            !t) ||
          ((e = lm(e.nextSibling)), e === null)
        )
          return null;
      return e;
    }
    function om(e) {
      return e.data === `$?` || e.data === `$~`;
    }
    function sm(e) {
      return (
        e.data === `$!` ||
        (e.data === `$?` && e.ownerDocument.readyState !== `loading`)
      );
    }
    function cm(e, t) {
      var n = e.ownerDocument;
      if (e.data === `$~`) e._reactRetry = t;
      else if (e.data !== `$?` || n.readyState !== `loading`) t();
      else {
        var r = function () {
          (t(), n.removeEventListener(`DOMContentLoaded`, r));
        };
        (n.addEventListener(`DOMContentLoaded`, r), (e._reactRetry = r));
      }
    }
    function lm(e) {
      for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3) break;
        if (t === 8) {
          if (
            ((t = e.data),
            t === `$` ||
              t === `$!` ||
              t === `$?` ||
              t === `$~` ||
              t === `&` ||
              t === `F!` ||
              t === `F`)
          )
            break;
          if (t === `/$` || t === `/&`) return null;
        }
      }
      return e;
    }
    var um = null;
    function dm(e) {
      e = e.nextSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$` || n === `/&`) {
            if (t === 0) return lm(e.nextSibling);
            t--;
          } else
            (n !== `$` &&
              n !== `$!` &&
              n !== `$?` &&
              n !== `$~` &&
              n !== `&`) ||
              t++;
        }
        e = e.nextSibling;
      }
      return null;
    }
    function fm(e) {
      e = e.previousSibling;
      for (var t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (
            n === `$` ||
            n === `$!` ||
            n === `$?` ||
            n === `$~` ||
            n === `&`
          ) {
            if (t === 0) return e;
            t--;
          } else (n !== `/$` && n !== `/&`) || t++;
        }
        e = e.previousSibling;
      }
      return null;
    }
    function pm(e, t) {
      function n() {
        r = !0;
      }
      if (e.ownerDocument.activeElement === e) return !0;
      var r = !1;
      try {
        (e.ownerDocument.addEventListener(`focus`, n, !0),
          (e.focus || HTMLElement.prototype.focus).call(e, t));
      } finally {
        e.ownerDocument.removeEventListener(`focus`, n, !0);
      }
      return r;
    }
    function mm(e) {
      yp(function () {
        yp(function (t) {
          return e(t);
        });
      });
    }
    function hm(e, t, n) {
      switch (((t = lp(n)), e)) {
        case `html`:
          if (((e = t.documentElement), !e)) throw Error(s(452));
          return e;
        case `head`:
          if (((e = t.head), !e)) throw Error(s(453));
          return e;
        case `body`:
          if (((e = t.body), !e)) throw Error(s(454));
          return e;
        default:
          throw Error(s(451));
      }
    }
    function gm(e, t, n) {
      for (var r in n) {
        var i = n[r];
        n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
      }
      (n.dangerouslySetInnerHTML != null && (e.textContent = ``),
        e.onclick === vn && (e.onclick = null),
        Nt(e));
    }
    function _m(e) {
      for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
      Nt(e);
    }
    var vm = new Map(),
      ym = new Set();
    function bm(e) {
      if (typeof e.getRootNode == `function`) {
        var t = e.getRootNode();
        if (t.nodeType === 9 || t.nodeType === 11) return t;
      }
      return e.nodeType === 9 ? e : e.ownerDocument;
    }
    var xm = P.d;
    P.d = { f: Sm, r: Cm, D: Em, C: Dm, L: Om, m: km, X: jm, S: Am, M: Mm };
    function Sm() {
      var e = xm.f(),
        t = zd();
      return e || t;
    }
    function Cm(e) {
      var t = Ft(e);
      t !== null && t.tag === 5 && t.type === `form` ? ec(t) : xm.r(e);
    }
    var wm = typeof document > `u` ? null : document;
    function Tm(e, t, n) {
      var r = wm;
      if (r && typeof t == `string` && t) {
        var i = an(t);
        ((i = `link[rel="` + e + `"][href="` + i + `"]`),
          typeof n == `string` && (i += `[crossorigin="` + n + `"]`),
          ym.has(i) ||
            (ym.add(i),
            (e = { rel: e, crossOrigin: n, href: t }),
            r.querySelector(i) === null &&
              ((t = r.createElement(`link`)),
              np(t, `link`, e),
              Rt(t),
              r.head.appendChild(t))));
      }
    }
    function Em(e) {
      (xm.D(e), Tm(`dns-prefetch`, e, null));
    }
    function Dm(e, t) {
      (xm.C(e, t), Tm(`preconnect`, e, t));
    }
    function Om(e, t, n) {
      xm.L(e, t, n);
      var r = wm;
      if (r && e && t) {
        var i = `link[rel="preload"][as="` + an(t) + `"]`;
        t === `image` && n && n.imageSrcSet
          ? ((i += `[imagesrcset="` + an(n.imageSrcSet) + `"]`),
            typeof n.imageSizes == `string` &&
              (i += `[imagesizes="` + an(n.imageSizes) + `"]`))
          : (i += `[href="` + an(e) + `"]`);
        var a = i;
        switch (t) {
          case `style`:
            a = Pm(e);
            break;
          case `script`:
            a = Rm(e);
        }
        if (!(
          vm.has(a) ||
          ((e = T(
            {
              rel: `preload`,
              href: t === `image` && n && n.imageSrcSet ? void 0 : e,
              as: t,
            },
            n,
          )),
          vm.set(a, e),
          r.querySelector(i) !== null ||
            (t === `style` && r.querySelector(Fm(a))) ||
            (t === `script` && r.querySelector(zm(a))))
        )) {
          var o = r.createElement(`link`);
          (np(o, `link`, e),
            t === `style` &&
              ((o[Mt] = !0),
              (o.onload = o.onerror =
                function () {
                  zt(o);
                })),
            Rt(o),
            r.head.appendChild(o));
        }
      }
    }
    function km(e, t) {
      xm.m(e, t);
      var n = wm;
      if (n && e) {
        var r = t && typeof t.as == `string` ? t.as : `script`,
          i =
            `link[rel="modulepreload"][as="` +
            an(r) +
            `"][href="` +
            an(e) +
            `"]`,
          a = i;
        switch (r) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            a = Rm(e);
        }
        if (
          !vm.has(a) &&
          ((e = T({ rel: `modulepreload`, href: e }, t)),
          vm.set(a, e),
          n.querySelector(i) === null)
        ) {
          switch (r) {
            case `audioworklet`:
            case `paintworklet`:
            case `serviceworker`:
            case `sharedworker`:
            case `worker`:
            case `script`:
              if (n.querySelector(zm(a))) return;
          }
          ((r = n.createElement(`link`)),
            np(r, `link`, e),
            Rt(r),
            n.head.appendChild(r));
        }
      }
    }
    function Am(e, t, n) {
      xm.S(e, t, n);
      var r = wm;
      if (r && e) {
        var i = Lt(r).hoistableStyles,
          a = Pm(e);
        t = t || `default`;
        var o = i.get(a);
        if (!o) {
          var s = { loading: 0, preload: null };
          if ((o = r.querySelector(Fm(a)))) s.loading = 5;
          else {
            ((e = T({ rel: `stylesheet`, href: e, "data-precedence": t }, n)),
              (n = vm.get(a)) && Hm(e, n));
            var c = (o = r.createElement(`link`));
            (Rt(c),
              np(c, `link`, e),
              (c._p = new Promise(function (e, t) {
                ((c.onload = e), (c.onerror = t));
              })),
              c.addEventListener(`load`, function () {
                s.loading |= 1;
              }),
              c.addEventListener(`error`, function () {
                s.loading |= 2;
              }),
              (s.loading |= 4),
              Vm(o, t, r));
          }
          ((o = { type: `stylesheet`, instance: o, count: 1, state: s }),
            i.set(a, o));
        }
      }
    }
    function jm(e, t) {
      xm.X(e, t);
      var n = wm;
      if (n && e) {
        var r = Lt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = T({ src: e, async: !0 }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            Rt(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Mm(e, t) {
      xm.M(e, t);
      var n = wm;
      if (n && e) {
        var r = Lt(n).hoistableScripts,
          i = Rm(e),
          a = r.get(i);
        a ||
          ((a = n.querySelector(zm(i))),
          a ||
            ((e = T({ src: e, async: !0, type: `module` }, t)),
            (t = vm.get(i)) && Um(e, t),
            (a = n.createElement(`script`)),
            Rt(a),
            np(a, `link`, e),
            n.head.appendChild(a)),
          (a = { type: `script`, instance: a, count: 1, state: null }),
          r.set(i, a));
      }
    }
    function Nm(e, t, n, r) {
      var i = (i = Te.current) ? bm(i) : null;
      if (!i) throw Error(s(446));
      switch (e) {
        case `meta`:
        case `title`:
          return null;
        case `style`:
          return typeof n.precedence == `string` && typeof n.href == `string`
            ? ((n = Pm(n.href)),
              (t = Lt(i).hoistableStyles),
              (r = t.get(n)),
              r ||
                ((r = { type: `style`, instance: null, count: 0, state: null }),
                t.set(n, r)),
              r)
            : { type: `void`, instance: null, count: 0, state: null };
        case `link`:
          if (
            n.rel === `stylesheet` &&
            typeof n.href == `string` &&
            typeof n.precedence == `string`
          ) {
            e = Pm(n.href);
            var a = Lt(i).hoistableStyles,
              o = a.get(e);
            if (
              (o ||
                ((i = i.ownerDocument || i),
                (o = {
                  type: `stylesheet`,
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                a.set(e, o),
                (a = i.querySelector(Fm(e)))
                  ? a._p || ((o.instance = a), (o.state.loading = 5))
                  : ((a = vm.get(e)),
                    a ||
                      ((a = {
                        rel: `preload`,
                        as: `style`,
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      vm.set(e, a)),
                    Lm(i, e, a, o.state))),
              t && r === null)
            )
              throw Error(s(528, ``));
            return o;
          }
          if (t && r !== null) throw Error(s(529, ``));
          return null;
        case `script`:
          return (
            (t = n.async),
            (n = n.src),
            typeof n == `string` &&
            t &&
            typeof t != `function` &&
            typeof t != `symbol`
              ? ((n = Rm(n)),
                (t = Lt(i).hoistableScripts),
                (r = t.get(n)),
                r ||
                  ((r = {
                    type: `script`,
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  t.set(n, r)),
                r)
              : { type: `void`, instance: null, count: 0, state: null }
          );
        default:
          throw Error(s(444, e));
      }
    }
    function Pm(e) {
      return `href="` + an(e) + `"`;
    }
    function Fm(e) {
      return `link[rel="stylesheet"][` + e + `]`;
    }
    function Im(e) {
      return T({}, e, { "data-precedence": e.precedence, precedence: null });
    }
    function Lm(e, t, n, r) {
      if ((t = e.querySelector(`link[rel="preload"][as="style"][` + t + `]`))) {
        if (!0 !== t[Mt]) {
          r.loading = 1;
          return;
        }
      } else
        ((t = e.createElement(`link`)),
          (t[Mt] = !0),
          (t.onload = t.onerror = zt.bind(null, t)),
          np(t, `link`, n),
          Rt(t),
          e.head.appendChild(t));
      ((r.preload = t),
        t.addEventListener(`load`, function () {
          return (r.loading |= 1);
        }),
        t.addEventListener(`error`, function () {
          return (r.loading |= 2);
        }));
    }
    function Rm(e) {
      return `[src="` + an(e) + `"]`;
    }
    function zm(e) {
      return `script[async]` + e;
    }
    function Bm(e, t, n) {
      if ((t.count++, t.instance === null))
        switch (t.type) {
          case `style`:
            var r = e.querySelector(`style[data-href~="` + an(n.href) + `"]`);
            if (r) return ((t.instance = r), Rt(r), r);
            var i = T({}, n, {
              "data-href": n.href,
              "data-precedence": n.precedence,
              href: null,
              precedence: null,
            });
            return (
              (r = (e.ownerDocument || e).createElement(`style`)),
              Rt(r),
              np(r, `style`, i),
              Vm(r, n.precedence, e),
              (t.instance = r)
            );
          case `stylesheet`:
            i = Pm(n.href);
            var a = e.querySelector(Fm(i));
            if (a) return ((t.state.loading |= 4), (t.instance = a), Rt(a), a);
            ((r = Im(n)),
              (i = vm.get(i)) && Hm(r, i),
              (a = (e.ownerDocument || e).createElement(`link`)),
              Rt(a));
            var o = a;
            return (
              (o._p = new Promise(function (e, t) {
                ((o.onload = e), (o.onerror = t));
              })),
              np(a, `link`, r),
              (t.state.loading |= 4),
              Vm(a, n.precedence, e),
              (t.instance = a)
            );
          case `script`:
            return (
              (a = Rm(n.src)),
              (i = e.querySelector(zm(a)))
                ? ((t.instance = i), Rt(i), i)
                : ((r = n),
                  (i = vm.get(a)) && ((r = T({}, n)), Um(r, i)),
                  (e = e.ownerDocument || e),
                  (i = e.createElement(`script`)),
                  Rt(i),
                  np(i, `link`, r),
                  e.head.appendChild(i),
                  (t.instance = i))
            );
          case `void`:
            return null;
          default:
            throw Error(s(443, t.type));
        }
      else
        t.type === `stylesheet` &&
          !(t.state.loading & 4) &&
          ((r = t.instance), (t.state.loading |= 4), Vm(r, n.precedence, e));
      return t.instance;
    }
    function Vm(e, t, n) {
      for (
        var r = n.querySelectorAll(
            `link[rel="stylesheet"][data-precedence],style[data-precedence]`,
          ),
          i = r.length ? r[r.length - 1] : null,
          a = i,
          o = 0;
        o < r.length;
        o++
      ) {
        var s = r[o];
        if (s.dataset.precedence === t) a = s;
        else if (a !== i) break;
      }
      a
        ? a.parentNode.insertBefore(e, a.nextSibling)
        : ((t = n.nodeType === 9 ? n.head : n),
          t.insertBefore(e, t.firstChild));
    }
    function Hm(e, t) {
      (e.crossOrigin ?? (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy ?? (e.referrerPolicy = t.referrerPolicy),
        e.title ?? (e.title = t.title));
    }
    function Um(e, t) {
      (e.crossOrigin ?? (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy ?? (e.referrerPolicy = t.referrerPolicy),
        e.integrity ?? (e.integrity = t.integrity));
    }
    var Wm = null;
    function Gm(e, t, n) {
      if (Wm === null) {
        var r = new Map(),
          i = (Wm = new Map());
        i.set(n, r);
      } else ((i = Wm), (r = i.get(n)), r || ((r = new Map()), i.set(n, r)));
      if (r.has(e)) return r;
      for (
        r.set(e, null), n = n.getElementsByTagName(e), i = 0;
        i < n.length;
        i++
      ) {
        var a = n[i];
        if (
          !(
            a[jt] ||
            a[wt] ||
            (e === `link` && a.getAttribute(`rel`) === `stylesheet`)
          ) &&
          a.namespaceURI !== `http://www.w3.org/2000/svg`
        ) {
          var o = a.getAttribute(t) || ``;
          o = e + o;
          var s = r.get(o);
          s ? s.push(a) : r.set(o, [a]);
        }
      }
      return r;
    }
    function Km(e, t, n) {
      ((e = e.ownerDocument || e),
        e.head.insertBefore(
          n,
          t === `title` ? e.querySelector(`head > title`) : null,
        ));
    }
    function qm(e, t, n) {
      if (n === 1 || t.itemProp != null) return !1;
      switch (e) {
        case `meta`:
        case `title`:
          return !0;
        case `style`:
          if (
            typeof t.precedence != `string` ||
            typeof t.href != `string` ||
            t.href === ``
          )
            break;
          return !0;
        case `link`:
          if (
            typeof t.rel != `string` ||
            typeof t.href != `string` ||
            t.href === `` ||
            t.onLoad ||
            t.onError
          )
            break;
          return (
            t.rel !== `stylesheet` ||
            ((e = t.disabled), typeof t.precedence == `string` && e == null)
          );
        case `script`:
          if (
            t.async &&
            typeof t.async != `function` &&
            typeof t.async != `symbol` &&
            !t.onLoad &&
            !t.onError &&
            t.src &&
            typeof t.src == `string`
          )
            return !0;
      }
      return !1;
    }
    function Jm(e, t) {
      return (
        e === `img` &&
        t.src != null &&
        t.src !== `` &&
        t.onLoad == null &&
        t.loading !== `lazy`
      );
    }
    function Ym(e) {
      return !(e.type === `stylesheet` && !(e.state.loading & 3));
    }
    function Xm(e) {
      return (
        (e.width || 100) *
        (e.height || 100) *
        (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) *
        0.25
      );
    }
    function Zm(e, t) {
      typeof t.decode == `function` &&
        (e.imgCount++,
        t.complete || ((e.imgBytes += Xm(t)), e.suspenseyImages.push(t)),
        (e = rh.bind(e)),
        t.decode().then(e, e));
    }
    function Qm(e, t, n, r) {
      if (
        n.type === `stylesheet` &&
        (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) &&
        !(n.state.loading & 4)
      ) {
        if (n.instance === null) {
          var i = Pm(r.href),
            a = t.querySelector(Fm(i));
          if (a) {
            ((t = a._p),
              typeof t == `object` &&
                t &&
                typeof t.then == `function` &&
                (e.count++, (e = nh.bind(e)), t.then(e, e)),
              (n.state.loading |= 4),
              (n.instance = a),
              Rt(a));
            return;
          }
          ((a = t.ownerDocument || t),
            (r = Im(r)),
            (i = vm.get(i)) && Hm(r, i),
            (a = a.createElement(`link`)),
            Rt(a));
          var o = a;
          ((o._p = new Promise(function (e, t) {
            ((o.onload = e), (o.onerror = t));
          })),
            np(a, `link`, r),
            (n.instance = a));
        }
        (e.stylesheets === null && (e.stylesheets = new Map()),
          e.stylesheets.set(n, t),
          (t = n.state.preload) &&
            !(n.state.loading & 3) &&
            (e.count++,
            (n = nh.bind(e)),
            t.addEventListener(`load`, n),
            t.addEventListener(`error`, n)));
      }
    }
    var $m = 0;
    function eh(e, t) {
      return (
        e.stylesheets && e.count === 0 && ah(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount
          ? function (n) {
              var r = setTimeout(function () {
                if ((e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
                  var t = e.unsuspend;
                  ((e.unsuspend = null), t());
                }
              }, 6e4 + t);
              0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
              var i = setTimeout(
                function () {
                  if (
                    ((e.waitingForImages = !1),
                    e.count === 0 &&
                      (e.stylesheets && ah(e, e.stylesheets), e.unsuspend))
                  ) {
                    var t = e.unsuspend;
                    ((e.unsuspend = null), t());
                  }
                },
                (e.imgBytes > $m ? 50 : 800) + t,
              );
              return (
                (e.unsuspend = n),
                function () {
                  ((e.unsuspend = null), clearTimeout(r), clearTimeout(i));
                }
              );
            }
          : null
      );
    }
    function th(e) {
      if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
        if (e.stylesheets) ah(e, e.stylesheets);
        else if (e.unsuspend) {
          var t = e.unsuspend;
          ((e.unsuspend = null), t());
        }
      }
    }
    function nh() {
      (this.count--, th(this));
    }
    function rh() {
      (this.imgCount--, th(this));
    }
    var ih = null;
    function ah(e, t) {
      ((e.stylesheets = null),
        e.unsuspend !== null &&
          (e.count++,
          (ih = new Map()),
          t.forEach(oh, e),
          (ih = null),
          nh.call(e)));
    }
    function oh(e, t) {
      if (!(t.state.loading & 4)) {
        var n = ih.get(e);
        if (n) var r = n.get(null);
        else {
          ((n = new Map()), ih.set(e, n));
          for (
            var i = e.querySelectorAll(
                `link[data-precedence],style[data-precedence]`,
              ),
              a = 0;
            a < i.length;
            a++
          ) {
            var o = i[a];
            (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) &&
              (n.set(o.dataset.precedence, o), (r = o));
          }
          r && n.set(null, r);
        }
        ((i = t.instance),
          (o = i.getAttribute(`data-precedence`)),
          (a = n.get(o) || r),
          a === r && n.set(null, i),
          n.set(o, i),
          this.count++,
          (r = nh.bind(this)),
          i.addEventListener(`load`, r),
          i.addEventListener(`error`, r),
          a
            ? a.parentNode.insertBefore(i, a.nextSibling)
            : ((e = e.nodeType === 9 ? e.head : e),
              e.insertBefore(i, e.firstChild)),
          (t.state.loading |= 4));
      }
    }
    var sh = {
      $$typeof: le,
      Provider: null,
      Consumer: null,
      _currentValue: ve,
      _currentValue2: ve,
      _threadCount: 0,
    };
    function ch(e, t, n, r, i, a, o, s, c) {
      ((this.tag = 1),
        (this.containerInfo = e),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = pt(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = pt(0)),
        (this.hiddenUpdates = pt(null)),
        (this.identifierPrefix = r),
        (this.onUncaughtError = i),
        (this.onCaughtError = a),
        (this.onRecoverableError = o),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = c),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
      return (
        (e = new ch(e, t, n, o, c, l, u, d, s)),
        (t = 1),
        !0 === a && (t |= 24),
        (a = Mi(3, null, null, t)),
        (e.current = a),
        (a.stateNode = e),
        (t = ka()),
        t.refCount++,
        (e.pooledCache = t),
        t.refCount++,
        (a.memoizedState = { element: r, isDehydrated: n, cache: t }),
        fo(a),
        e
      );
    }
    function uh(e) {
      return e ? (e = Ai) : Ai;
    }
    function dh(e, t, n, r, i, a) {
      ((i = uh(i)),
        r.context === null ? (r.context = i) : (r.pendingContext = i),
        (r = mo(t)),
        (r.payload = { element: n }),
        (a = a === void 0 ? null : a),
        a !== null && (r.callback = a),
        (n = ho(e, r, t)),
        n !== null && (Pd(n, e, t), go(n, e, t)));
    }
    function fh(e, t) {
      if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t;
      }
    }
    function ph(e, t) {
      (fh(e, t), (e = e.alternate) && fh(e, t));
    }
    function mh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = Di(e, 67108864);
        (t !== null && Pd(t, e, 67108864), ph(e, 67108864));
      }
    }
    function hh(e) {
      if (e.tag === 13 || e.tag === 31) {
        var t = jd();
        t = yt(t);
        var n = Di(e, t);
        (n !== null && Pd(n, e, t), ph(e, t));
      }
    }
    var gh = !0;
    function _h(e, t, n, r) {
      var i = N.T;
      N.T = null;
      var a = P.p;
      try {
        ((P.p = 2), yh(e, t, n, r));
      } finally {
        ((P.p = a), (N.T = i));
      }
    }
    function vh(e, t, n, r) {
      var i = N.T;
      N.T = null;
      var a = P.p;
      try {
        ((P.p = 8), yh(e, t, n, r));
      } finally {
        ((P.p = a), (N.T = i));
      }
    }
    function yh(e, t, n, r) {
      if (gh) {
        var i = bh(r);
        if (i === null) (Kf(e, t, r, xh, n), Mh(e, r));
        else if (Ph(i, e, t, n, r)) r.stopPropagation();
        else if ((Mh(e, r), t & 4 && -1 < jh.indexOf(e))) {
          for (; i !== null;) {
            var a = Ft(i);
            if (a !== null)
              switch (a.tag) {
                case 3:
                  if (
                    ((a = a.stateNode), a.current.memoizedState.isDehydrated)
                  ) {
                    var o = st(a.pendingLanes);
                    if (o !== 0) {
                      var s = a;
                      for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
                        var c = 1 << (31 - et(o));
                        ((s.entanglements[1] |= c), (o &= ~c));
                      }
                      (Ef(a), !(q & 6) && ((gd = He() + 500), Df(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((s = Di(a, 2)), s !== null && Pd(s, a, 2), zd(), ph(a, 2));
              }
            if (((a = bh(r)), a === null && Kf(e, t, r, xh, n), a === i)) break;
            i = a;
          }
          i !== null && r.stopPropagation();
        } else Kf(e, t, r, null, n);
      }
    }
    function bh(e) {
      return ((e = bn(e)), Sh(e));
    }
    var xh = null;
    function Sh(e) {
      if (((xh = null), (e = Pt(e)), e !== null)) {
        var t = l(e);
        if (t === null) e = null;
        else {
          var n = t.tag;
          if (n === 13) {
            if (((e = u(t)), e !== null)) return e;
            e = null;
          } else if (n === 31) {
            if (((e = d(t)), e !== null)) return e;
            e = null;
          } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
              return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null;
          } else t !== e && (e = null);
        }
      }
      return ((xh = e), null);
    }
    function Ch(e) {
      switch (e) {
        case `beforetoggle`:
        case `cancel`:
        case `click`:
        case `close`:
        case `contextmenu`:
        case `copy`:
        case `cut`:
        case `auxclick`:
        case `dblclick`:
        case `dragend`:
        case `dragstart`:
        case `drop`:
        case `focusin`:
        case `focusout`:
        case `input`:
        case `invalid`:
        case `keydown`:
        case `keypress`:
        case `keyup`:
        case `mousedown`:
        case `mouseup`:
        case `paste`:
        case `pause`:
        case `play`:
        case `pointercancel`:
        case `pointerdown`:
        case `pointerup`:
        case `ratechange`:
        case `reset`:
        case `seeked`:
        case `submit`:
        case `toggle`:
        case `touchcancel`:
        case `touchend`:
        case `touchstart`:
        case `volumechange`:
        case `change`:
        case `selectionchange`:
        case `textInput`:
        case `compositionstart`:
        case `compositionend`:
        case `compositionupdate`:
        case `beforeblur`:
        case `afterblur`:
        case `beforeinput`:
        case `blur`:
        case `fullscreenchange`:
        case `fullscreenerror`:
        case `focus`:
        case `hashchange`:
        case `popstate`:
        case `select`:
        case `selectstart`:
          return 2;
        case `drag`:
        case `dragenter`:
        case `dragexit`:
        case `dragleave`:
        case `dragover`:
        case `mousemove`:
        case `mouseout`:
        case `mouseover`:
        case `pointermove`:
        case `pointerout`:
        case `pointerover`:
        case `resize`:
        case `scroll`:
        case `touchmove`:
        case `wheel`:
        case `mouseenter`:
        case `mouseleave`:
        case `pointerenter`:
        case `pointerleave`:
          return 8;
        case `message`:
          switch (Ue()) {
            case We:
              return 2;
            case Ge:
              return 8;
            case Ke:
            case qe:
              return 32;
            case Je:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var wh = !1,
      Th = null,
      Eh = null,
      Dh = null,
      Oh = new Map(),
      kh = new Map(),
      Ah = [],
      jh =
        `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(
          ` `,
        );
    function Mh(e, t) {
      switch (e) {
        case `focusin`:
        case `focusout`:
          Th = null;
          break;
        case `dragenter`:
        case `dragleave`:
          Eh = null;
          break;
        case `mouseover`:
        case `mouseout`:
          Dh = null;
          break;
        case `pointerover`:
        case `pointerout`:
          Oh.delete(t.pointerId);
          break;
        case `gotpointercapture`:
        case `lostpointercapture`:
          kh.delete(t.pointerId);
      }
    }
    function Nh(e, t, n, r, i, a) {
      return e === null || e.nativeEvent !== a
        ? ((e = {
            blockedOn: t,
            domEventName: n,
            eventSystemFlags: r,
            nativeEvent: a,
            targetContainers: [i],
          }),
          t !== null && ((t = Ft(t)), t !== null && mh(t)),
          e)
        : ((e.eventSystemFlags |= r),
          (t = e.targetContainers),
          i !== null && t.indexOf(i) === -1 && t.push(i),
          e);
    }
    function Ph(e, t, n, r, i) {
      switch (t) {
        case `focusin`:
          return ((Th = Nh(Th, e, t, n, r, i)), !0);
        case `dragenter`:
          return ((Eh = Nh(Eh, e, t, n, r, i)), !0);
        case `mouseover`:
          return ((Dh = Nh(Dh, e, t, n, r, i)), !0);
        case `pointerover`:
          var a = i.pointerId;
          return (Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0);
        case `gotpointercapture`:
          return (
            (a = i.pointerId),
            kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)),
            !0
          );
      }
      return !1;
    }
    function Fh(e) {
      var t = Pt(e.target);
      if (t !== null) {
        var n = l(t);
        if (n !== null) {
          if (((t = n.tag), t === 13)) {
            if (((t = u(n)), t !== null)) {
              ((e.blockedOn = t),
                St(e.priority, function () {
                  hh(n);
                }));
              return;
            }
          } else if (t === 31) {
            if (((t = d(n)), t !== null)) {
              ((e.blockedOn = t),
                St(e.priority, function () {
                  hh(n);
                }));
              return;
            }
          } else if (
            t === 3 &&
            n.stateNode.current.memoizedState.isDehydrated
          ) {
            e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
            return;
          }
        }
      }
      e.blockedOn = null;
    }
    function Ih(e) {
      if (e.blockedOn !== null) return !1;
      for (var t = e.targetContainers; 0 < t.length;) {
        var n = bh(e.nativeEvent);
        if (n === null) {
          n = e.nativeEvent;
          var r = new n.constructor(n.type, n);
          ((yn = r), n.target.dispatchEvent(r), (yn = null));
        } else return ((t = Ft(n)), t !== null && mh(t), (e.blockedOn = n), !1);
        t.shift();
      }
      return !0;
    }
    function Lh(e, t, n) {
      Ih(e) && n.delete(t);
    }
    function Rh() {
      ((wh = !1),
        Th !== null && Ih(Th) && (Th = null),
        Eh !== null && Ih(Eh) && (Eh = null),
        Dh !== null && Ih(Dh) && (Dh = null),
        Oh.forEach(Lh),
        kh.forEach(Lh));
    }
    function zh(e, n) {
      e.blockedOn === n &&
        ((e.blockedOn = null),
        wh ||
          ((wh = !0),
          t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
    }
    var Bh = null;
    function Vh(e) {
      Bh !== e &&
        ((Bh = e),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
          Bh === e && (Bh = null);
          for (var t = 0; t < e.length; t += 3) {
            var n = e[t],
              r = e[t + 1],
              i = e[t + 2];
            if (typeof r != `function`) {
              if (Sh(r || n) === null) continue;
              break;
            }
            var a = Ft(n);
            a !== null &&
              (e.splice(t, 3),
              (t -= 3),
              Qs(
                a,
                { pending: !0, data: i, method: n.method, action: r },
                r,
                i,
              ));
          }
        }));
    }
    function Hh(e) {
      function t(t) {
        return zh(t, e);
      }
      (Th !== null && zh(Th, e),
        Eh !== null && zh(Eh, e),
        Dh !== null && zh(Dh, e),
        Oh.forEach(t),
        kh.forEach(t));
      for (var n = 0; n < Ah.length; n++) {
        var r = Ah[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
      for (; 0 < Ah.length && ((n = Ah[0]), n.blockedOn === null);)
        (Fh(n), n.blockedOn === null && Ah.shift());
      if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
        for (r = 0; r < n.length; r += 3) {
          var i = n[r],
            a = n[r + 1],
            o = i[Tt] || null;
          if (typeof a == `function`) o || Vh(n);
          else if (o) {
            var s = null;
            if (a && a.hasAttribute(`formAction`)) {
              if (((i = a), (o = a[Tt] || null))) s = o.formAction;
              else if (Sh(i) !== null) continue;
            } else s = o.action;
            (typeof s == `function`
              ? (n[r + 1] = s)
              : (n.splice(r, 3), (r -= 3)),
              Vh(n));
          }
        }
    }
    function Uh() {
      function e(e) {
        e.canIntercept &&
          e.info === `react-transition` &&
          e.intercept({
            handler: function () {
              return new Promise(function (e) {
                return (i = e);
              });
            },
            focusReset: `manual`,
            scroll: `manual`,
          });
      }
      function t() {
        (i !== null && (i(), (i = null)), r || setTimeout(n, 20));
      }
      function n() {
        if (!r && !navigation.transition) {
          var e = navigation.currentEntry;
          e &&
            e.url != null &&
            navigation.navigate(e.url, {
              state: e.getState(),
              info: `react-transition`,
              history: `replace`,
            });
        }
      }
      if (typeof navigation == `object`) {
        var r = !1,
          i = null;
        return (
          navigation.addEventListener(`navigate`, e),
          navigation.addEventListener(`navigatesuccess`, t),
          navigation.addEventListener(`navigateerror`, t),
          setTimeout(n, 100),
          function () {
            ((r = !0),
              navigation.removeEventListener(`navigate`, e),
              navigation.removeEventListener(`navigatesuccess`, t),
              navigation.removeEventListener(`navigateerror`, t),
              i !== null && (i(), (i = null)));
          }
        );
      }
    }
    function Wh(e) {
      this._internalRoot = e;
    }
    ((Gh.prototype.render = Wh.prototype.render =
      function (e) {
        var t = this._internalRoot;
        if (t === null) throw Error(s(409));
        dh(t.current, jd(), e, t, null, null);
      }),
      (Gh.prototype.unmount = Wh.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (dh(e.current, 2, null, e, null, null), zd(), (t[Et] = null));
          }
        }));
    function Gh(e) {
      this._internalRoot = e;
    }
    Gh.prototype.unstable_scheduleHydration = function (e) {
      if (e) {
        var t = xt();
        e = { blockedOn: null, target: e, priority: t };
        for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
        (Ah.splice(n, 0, e), n === 0 && Fh(e));
      }
    };
    var Kh = r.version;
    if (Kh !== `19.3.1`) throw Error(s(527, Kh, `19.3.1`));
    P.findDOMNode = function (e) {
      var t = e._reactInternals;
      if (t === void 0)
        throw typeof e.render == `function`
          ? Error(s(188))
          : ((e = Object.keys(e).join(`,`)), Error(s(268, e)));
      return (
        (e = p(t)),
        (e = e === null ? null : m(e)),
        (e = e === null ? null : e.stateNode)
      );
    };
    var qh = {
      bundleType: 0,
      version: `19.3.1`,
      rendererPackageName: `react-dom`,
      currentDispatcherRef: N,
      reconcilerVersion: `19.3.1`,
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
      var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
      if (!Jh.isDisabled && Jh.supportsFiber)
        try {
          ((Ze = Jh.inject(qh)), (Qe = Jh));
        } catch {}
    }
    e.createRoot = function (e, t) {
      if (!c(e)) throw Error(s(299));
      var n = !1,
        r = ``,
        i = xc,
        a = Sc,
        o = Cc;
      return (
        t != null &&
          (!0 === t.unstable_strictMode && (n = !0),
          t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
          t.onCaughtError !== void 0 && (a = t.onCaughtError),
          t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
        (t = lh(e, 1, !1, null, null, n, r, null, i, a, o, Uh)),
        (e[Et] = t.current),
        Wf(e),
        new Wh(t)
      );
    };
  }),
  c = e((e, t) => {
    function n() {
      if (
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
      )
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
        } catch (e) {
          console.error(e);
        }
    }
    (n(), (t.exports = s()));
  }),
  l = n(),
  u = c(),
  d = [],
  f = () => d.slice();
async function p(e, t = 700, n = `Aa اردو हिन्दी`, r = !1) {
  try {
    let i = r ? `italic ` : ``;
    await Promise.all([
      document.fonts.load(`${i}${t} 40px "${e}"`, n),
      document.fonts.load(`${i}400 40px "${e}"`, n),
    ]);
  } catch {}
}
async function m(e) {
  let t = [p(e.font, e.fontWeight, void 0, e.italic)];
  (e.keyFont
    ? t.push(p(e.keyFont, e.fontWeight, void 0, e.keyItalic))
    : e.keyItalic && t.push(p(e.font, e.fontWeight, void 0, !0)),
    await Promise.all(t));
}
async function h(e) {
  let t =
      e.name
        .replace(/\.[^.]+$/, ``)
        .replace(/[^\w \-]/g, ``)
        .trim() || `Custom Font`,
    n = new FontFace(t, await e.arrayBuffer());
  return (await n.load(), document.fonts.add(n), d.includes(t) || d.push(t), t);
}
var g = e((e) => {
    var t = Symbol.for(`react.transitional.element`),
      n = Symbol.for(`react.fragment`);
    function r(e, n, r) {
      var i = null;
      if (
        (r !== void 0 && (i = `` + r),
        n.key !== void 0 && (i = `` + n.key),
        `key` in n)
      )
        for (var a in ((r = {}), n)) a !== `key` && (r[a] = n[a]);
      else r = n;
      return (
        (n = r.ref),
        { $$typeof: t, type: e, key: i, ref: n === void 0 ? null : n, props: r }
      );
    }
    ((e.Fragment = n), (e.jsx = r), (e.jsxs = r));
  }),
  _ = e((e, t) => {
    t.exports = g();
  })();
function v({ size: e = 28 }) {
  return (0, _.jsxs)(`span`, {
    className: `inline-flex items-center`,
    "aria-label": `Qureshi Designer`,
    children: [
      (0, _.jsx)(`img`, {
        className: `qd-logo-img qd-logo-dark`,
        src: `/img/logo.png`,
        alt: `Qureshi Designer`,
        decoding: `async`,
      }),
      (0, _.jsx)(`img`, {
        className: `qd-logo-img qd-logo-light`,
        src: `/img/logo-light.png`,
        alt: ``,
        "aria-hidden": `true`,
        decoding: `async`,
      }),
    ],
  });
}
var y = {
    tagline: {
      en: `Free AI captions for South Asian creators`,
      ru: `South Asian creators ke liye muft AI captions`,
      ur: `جنوبی ایشیائی کریئیٹرز کے لیے مفت AI کیپشنز`,
    },
    start: {
      en: `Start captioning`,
      ru: `Captions shuru karein`,
      ur: `کیپشننگ شروع کریں`,
    },
    drop: {
      en: `Drop a video or audio file here`,
      ru: `Video ya audio file yahan chhorein`,
      ur: `ویڈیو یا آڈیو فائل یہاں چھوڑیں`,
    },
    or: {
      en: `or click to choose`,
      ru: `ya click karke chunein`,
      ur: `یا کلک کر کے چنیں`,
    },
    language: {
      en: `Spoken language`,
      ru: `Bolne wali zubaan`,
      ur: `بولی جانے والی زبان`,
    },
    model: { en: `Model`, ru: `Model`, ur: `ماڈل` },
    transcribe: {
      en: `Transcribe`,
      ru: `Transcribe karein`,
      ur: `ٹرانسکرائب کریں`,
    },
    cancel: { en: `Cancel`, ru: `Cancel`, ur: `منسوخ` },
    captions: { en: `Captions`, ru: `Captions`, ur: `کیپشنز` },
    style: { en: `Style`, ru: `Style`, ur: `انداز` },
    animate: { en: `Animate`, ru: `Animation`, ur: `اینیمیشن` },
    cleanup: { en: `Clean-up`, ru: `Safai`, ur: `صفائی` },
    export: { en: `Export`, ru: `Export`, ur: `ایکسپورٹ` },
    projects: {
      en: `Your projects`,
      ru: `Aap ke projects`,
      ur: `آپ کے پروجیکٹس`,
    },
    newProject: { en: `New project`, ru: `Naya project`, ur: `نیا پروجیکٹ` },
    undo: { en: `Undo`, ru: `Undo`, ur: `واپس` },
    redo: { en: `Redo`, ru: `Redo`, ur: `دوبارہ` },
    how: {
      en: `How it works`,
      ru: `Ye kaise kaam karta hai`,
      ur: `یہ کیسے کام کرتا ہے`,
    },
    faq: { en: `Questions`, ru: `Sawalat`, ur: `سوالات` },
    features: {
      en: `What you get`,
      ru: `Aap ko kya milta hai`,
      ur: `آپ کو کیا ملتا ہے`,
    },
    render: {
      en: `Render video`,
      ru: `Video render karein`,
      ur: `ویڈیو رینڈر کریں`,
    },
  },
  b = (0, l.createContext)({ lang: `en`, setLang: () => {}, t: (e) => e });
function x({ children: e }) {
  let [t, n] = (0, l.useState)(() => {
    try {
      return localStorage.getItem(`qd-ui`) || `en`;
    } catch {
      return `en`;
    }
  });
  return (0, _.jsx)(b.Provider, {
    value: {
      lang: t,
      setLang: (e) => {
        n(e);
        try {
          localStorage.setItem(`qd-ui`, e);
        } catch {}
      },
      t: (e, n) => {
        var r, i;
        return (
          ((r = y[e]) == null ? void 0 : r[t]) ??
          ((i = y[e]) == null ? void 0 : i.en) ??
          n ??
          e
        );
      },
    },
    children: e,
  });
}
var S = () => (0, l.useContext)(b);
function ee({ onHome: e, children: t, nav: navOn }) {
  let { lang: n, setLang: r, t: tt } = S(),
    [i, a] = (0, l.useState)(() => {
      let e = document.documentElement;
      return (
        e.dataset.theme || (e.classList.contains(`dark`) ? `dark` : `light`)
      );
    });
  return (
    (0, l.useEffect)(() => {
      let e = document.documentElement;
      (e.classList.toggle(
        `dark`,
        ![`light`, `rose`, `mint`, `sky`].includes(i),
      ),
        i === `dark` || i === `light`
          ? delete e.dataset.theme
          : (e.dataset.theme = i));
      try {
        localStorage.setItem(`qd-theme`, i);
      } catch {}
    }, [i]),
    (0, _.jsx)(`header`, {
      className: `glass-bar sticky top-0 z-40 border-b border-line` + (navOn ? ` qd-home-hdr` : ``),
      children: (0, _.jsxs)(`div`, {
        className: `mx-auto flex max-w-[1600px] items-center gap-3 px-4 py-2.5`,
        children: [
          (0, _.jsx)(`button`, {
            onClick: e,
            className: `rounded-lg`,
            "aria-label": `Home`,
            children: (0, _.jsx)(v, {}),
          }),
          navOn ? PH(`nav`, { className: `qd-nav`, "aria-label": `Sections` }, [[`#about`, `About`], [`#languages`, `Languages`], [`#styles`, `Styles`], [`#features`, `Features`], [`#how`, `How it works`], [`/audio/`, `Audio Studio`], [`#faq`, `FAQ`]].map(([h, x]) => PH(`a`, { key: h, href: h }, x))) : null,
          (0, _.jsxs)(`div`, {
            className: `ml-auto flex items-center gap-2`,
            children: [
              t,
              (0, _.jsx)(QDX_AuthMenu, {}),
              (0, _.jsx)(`label`, {
                className: `sr-only`,
                htmlFor: `ui-lang`,
                children: `Interface language`,
              }),
              (0, _.jsxs)(`select`, {
                id: `ui-lang`,
                className: `field !w-auto !py-1`,
                value: n,
                onChange: (e) => r(e.target.value),
                children: [
                  (0, _.jsx)(`option`, { value: `en`, children: `English` }),
                  (0, _.jsx)(`option`, { value: `ru`, children: `Roman Urdu` }),
                  (0, _.jsx)(`option`, { value: `ur`, children: `اردو` }),
                ],
              }),
              (0, _.jsx)(`select`, {
                className: `field !w-auto !py-1`,
                "aria-label": `Colour theme`,
                title: `Colour theme`,
                value: i,
                onChange: (e) => a(e.target.value),
                children: [
                  [`dark`, `Dark`],
                  [`light`, `Light`],
                  [`ocean`, `Ocean Blue`],
                  [`emerald`, `Emerald`],
                  [`royal`, `Royal Purple`],
                  [`sunset`, `Sunset`],
                  [`crimson`, `Crimson`],
                  [`neon`, `Neon Pink`],
                  [`rose`, `Rose Light`],
                  [`mint`, `Mint Light`],
                  [`sky`, `Sky Light`],
                ].map(([e, t]) =>
                  (0, _.jsx)(`option`, { value: e, children: t }, e),
                ),
              }),
            ],
          }),
        ],
      }),
    })
  );
}
var C = {
    tiny: {
      id: `onnx-community/whisper-tiny_timestamped`,
      label: `Lite`,
      mb: { wasm: 39, webgpu: 114 },
      note: `Smallest and fastest. English only. Not reliable for Urdu or Hindi`,
    },
    fast: {
      id: `onnx-community/whisper-base_timestamped`,
      label: `Fast`,
      mb: { wasm: 73, webgpu: 197 },
      note: `Quick, fine for clear English. Not reliable for Urdu or Hindi`,
    },
    accurate: {
      id: `onnx-community/whisper-small_timestamped`,
      label: `Accurate`,
      mb: { wasm: 238, webgpu: 559 },
      note: `Recommended for Urdu, Hindi, Roman Urdu and mixed speech. About 240 MB download the first time`,
    },
  },
  w = (e, t) => `~${C[e].mb[t]} MB`,
  te = () => {
    try {
      let e = navigator.userAgentData;
      if (
        (e && typeof e.mobile == `boolean` && e.mobile) ||
        /Android|iPhone|iPad|iPod|Mobile|HarmonyOS/i.test(
          navigator.userAgent,
        ) ||
        (navigator.platform === `MacIntel` && navigator.maxTouchPoints > 1)
      )
        return !0;
      let t = navigator.deviceMemory;
      if (typeof t == `number` && t <= 2) return !0;
    } catch {}
    return !1;
  },
  T = null,
  ne = null,
  re = () => (
    ne ||
      (ne = (async () => {
        try {
          var e, t;
          T = !!(await ((e = navigator.gpu) == null ||
          (t = e.requestAdapter) == null
            ? void 0
            : t.call(e)));
        } catch {
          T = !1;
        }
        return T;
      })()),
    ne
  ),
  ie = () => T === !0,
  ae = () => typeof crossOriginIsolated < `u` && crossOriginIsolated;
async function oe() {
  return te() ? `wasm` : (await re()) ? `webgpu` : `wasm`;
}
var se = 4e4,
  ce = 3;
function le(e, t, n) {
  let r = null,
    i = !1,
    a = !1,
    o = `wasm`,
    s = null,
    c = null,
    l = null,
    u = null,
    d = Date.now(),
    f = 0,
    p = (e) => {
      ((u = e),
        window.clearInterval(f),
        r == null || r.terminate(),
        l == null || l(e));
    },
    m = () => {
      if (!r || !s) return;
      let e = s.slice();
      r.postMessage({ type: `run`, language: t, samples: e }, [e.buffer]);
    },
    h = (t, l) => {
      if (i) return;
      (r == null || r.terminate(), (o = t), (a = !1), (d = Date.now()));
      let u = new Worker(
        new URL(`/assets/whisper.worker-QDfix2.js`, `` + import.meta.url),
        { type: `module` },
      );
      ((r = u),
        (u.onmessage = (e) => {
          let r = e.data;
          r.type === `status`
            ? n.onStatus(r.label)
            : r.type === `download`
              ? ((d = Date.now()), n.onDownload(r.pct, r.loaded, r.total))
              : r.type === `loaded`
                ? ((a = !0),
                  window.clearInterval(f),
                  n.onStatus(`Model ready`),
                  n.onDownload(100, 0, 0),
                  s && m())
                : r.type === `progress`
                  ? (n.onStatus(`Transcribing`), n.onProgress(r.pct))
                  : r.type === `retry-wasm`
                    ? (n.onStatus(`GPU not usable, switching to CPU`),
                      h(`wasm`, 0))
                    : r.type === `done`
                      ? (window.clearInterval(f),
                        u.terminate(),
                        c == null || c({ words: r.words, device: o }))
                      : r.type === `cancelled`
                        ? (u.terminate(), p(Error(`cancelled`)))
                        : r.type === `error` &&
                          (r.retryable && l + 1 < ce
                            ? (n.onStatus(
                                `Download interrupted, retrying (${l + 2}/${ce})`,
                              ),
                              h(t, l + 1))
                            : p(Error(r.message)));
        }),
        (u.onerror = (e) =>
          p(Error(e.message || `The transcription worker crashed.`))),
        u.postMessage({
          type: `load`,
          model: C[e].id,
          device: t,
          mirror: l > 0,
        }),
        window.clearInterval(f),
        (f = window.setInterval(() => {
          !a &&
            Date.now() - d > se &&
            (l + 1 < ce
              ? (n.onStatus(`Download stalled, retrying (${l + 2}/${ce})`),
                h(t, l + 1))
              : p(
                  Error(
                    `The model download stalled. Check your internet connection and try again, or choose the Lite model.`,
                  ),
                ));
        }, 5e3)));
    };
  return (
    oe().then((e) => h(e, 0)),
    {
      run: (e) =>
        new Promise((t, n) => {
          u ? n(u) : ((s = e), (c = t), (l = n), a && m());
        }),
      cancel: () => {
        ((i = !0),
          window.clearInterval(f),
          r == null || r.postMessage({ type: `cancel` }),
          setTimeout(() => {
            (r == null || r.terminate(), l == null || l(Error(`cancelled`)));
          }, 800));
      },
    }
  );
}
function ue() {
  let [e, t] = (0, l.useState)(ie() ? !0 : null);
  return (
    (0, l.useEffect)(() => {
      re().then(t);
    }, []),
    e
  );
}
var de = (e, t, n) => {
    if (!t.has(e)) throw TypeError(`Cannot ` + n);
  },
  E = (e, t, n) => (
    de(e, t, `read from private field`),
    n ? n.call(e) : t.get(e)
  ),
  D = (e, t, n) => {
    if (t.has(e))
      throw TypeError(`Cannot add the same private member more than once`);
    t instanceof WeakSet ? t.add(e) : t.set(e, n);
  },
  O = (e, t, n, r) => (
    de(e, t, `write to private field`),
    r ? r.call(e, n) : t.set(e, n),
    n
  ),
  fe = (e, t, n, r) => ({
    set _(r) {
      O(e, t, r, n);
    },
    get _() {
      return E(e, t, r);
    },
  }),
  k = (e, t, n) => (de(e, t, `access private method`), n),
  A = new Uint8Array(8),
  pe = new DataView(A.buffer),
  me = (e) => [((e % 256) + 256) % 256],
  j = (e) => (pe.setUint16(0, e, !1), [A[0], A[1]]),
  he = (e) => (pe.setInt16(0, e, !1), [A[0], A[1]]),
  ge = (e) => (pe.setUint32(0, e, !1), [A[1], A[2], A[3]]),
  M = (e) => (pe.setUint32(0, e, !1), [A[0], A[1], A[2], A[3]]),
  _e = (e) => (pe.setInt32(0, e, !1), [A[0], A[1], A[2], A[3]]),
  N = (e) => (
    pe.setUint32(0, Math.floor(e / 2 ** 32), !1),
    pe.setUint32(4, e, !1),
    [A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]]
  ),
  P = (e) => (pe.setInt16(0, 256 * e, !1), [A[0], A[1]]),
  ve = (e) => (pe.setInt32(0, 2 ** 16 * e, !1), [A[0], A[1], A[2], A[3]]),
  ye = (e) => (pe.setInt32(0, 2 ** 30 * e, !1), [A[0], A[1], A[2], A[3]]),
  be = (e, t = !1) => {
    let n = Array(e.length)
      .fill(null)
      .map((t, n) => e.charCodeAt(n));
    return (t && n.push(0), n);
  },
  xe = (e) => e && e[e.length - 1],
  Se = (e) => {
    let t;
    for (let n of e)
      (!t || n.presentationTimestamp > t.presentationTimestamp) && (t = n);
    return t;
  },
  F = (e, t, n = !0) => {
    let r = e * t;
    return n ? Math.round(r) : r;
  },
  Ce = (e) => {
    let t = (Math.PI / 180) * e,
      n = Math.cos(t),
      r = Math.sin(t);
    return [n, r, 0, -r, n, 0, 0, 0, 1];
  },
  we = Ce(0),
  Te = (e) => [
    ve(e[0]),
    ve(e[1]),
    ye(e[2]),
    ve(e[3]),
    ve(e[4]),
    ye(e[5]),
    ve(e[6]),
    ve(e[7]),
    ye(e[8]),
  ],
  Ee = (e) =>
    !e || typeof e != `object`
      ? e
      : Array.isArray(e)
        ? e.map(Ee)
        : Object.fromEntries(Object.entries(e).map(([e, t]) => [e, Ee(t)])),
  De = (e) => e >= 0 && e < 2 ** 32,
  Oe = (e, t, n) => ({
    type: e,
    contents: t && new Uint8Array(t.flat(10)),
    children: n,
  }),
  I = (e, t, n, r, i) => Oe(e, [me(t), ge(n), r ?? []], i),
  ke = (e) =>
    e.fragmented
      ? Oe(`ftyp`, [be(`iso5`), M(512), be(`iso5`), be(`iso6`), be(`mp41`)])
      : Oe(`ftyp`, [
          be(`isom`),
          M(512),
          be(`isom`),
          e.holdsAvc ? be(`avc1`) : [],
          be(`mp41`),
        ]),
  Ae = (e) => ({ type: `mdat`, largeSize: e }),
  je = (e) => ({ type: `free`, size: e }),
  Me = (e, t, n = !1) =>
    Oe(`moov`, null, [Ne(t, e), ...e.map((e) => Pe(e, t)), n ? dt(e) : null]),
  Ne = (e, t) => {
    let n = F(
        Math.max(
          0,
          ...t
            .filter((e) => e.samples.length > 0)
            .map((e) => {
              let t = Se(e.samples);
              return t.presentationTimestamp + t.duration;
            }),
        ),
        rn,
      ),
      r = Math.max(...t.map((e) => e.id)) + 1,
      i = !De(e) || !De(n),
      a = i ? N : M;
    return I(`mvhd`, +i, 0, [
      a(e),
      a(e),
      M(rn),
      a(n),
      ve(1),
      P(1),
      Array(10).fill(0),
      Te(we),
      Array(24).fill(0),
      M(r),
    ]);
  },
  Pe = (e, t) => Oe(`trak`, null, [Fe(e, t), Ie(e, t)]),
  Fe = (e, t) => {
    let n = Se(e.samples),
      r = F(n ? n.presentationTimestamp + n.duration : 0, rn),
      i = !De(t) || !De(r),
      a = i ? N : M,
      o;
    return (
      (o =
        e.info.type === `video`
          ? typeof e.info.rotation == `number`
            ? Ce(e.info.rotation)
            : e.info.rotation
          : we),
      I(`tkhd`, +i, 3, [
        a(t),
        a(t),
        M(e.id),
        M(0),
        a(r),
        Array(8).fill(0),
        j(0),
        j(0),
        P(+(e.info.type === `audio`)),
        j(0),
        Te(o),
        ve(e.info.type === `video` ? e.info.width : 0),
        ve(e.info.type === `video` ? e.info.height : 0),
      ])
    );
  },
  Ie = (e, t) =>
    Oe(`mdia`, null, [
      Le(e, t),
      Re(e.info.type === `video` ? `vide` : `soun`),
      ze(e),
    ]),
  Le = (e, t) => {
    let n = Se(e.samples),
      r = F(n ? n.presentationTimestamp + n.duration : 0, e.timescale),
      i = !De(t) || !De(r),
      a = i ? N : M;
    return I(`mdhd`, +i, 0, [a(t), a(t), M(e.timescale), a(r), j(21956), j(0)]);
  },
  Re = (e) =>
    I(`hdlr`, 0, 0, [
      be(`mhlr`),
      be(e),
      M(0),
      M(0),
      M(0),
      be(`mp4-muxer-hdlr`, !0),
    ]),
  ze = (e) =>
    Oe(`minf`, null, [e.info.type === `video` ? Be() : Ve(), He(), Ge(e)]),
  Be = () => I(`vmhd`, 0, 1, [j(0), j(0), j(0), j(0)]),
  Ve = () => I(`smhd`, 0, 0, [j(0), j(0)]),
  He = () => Oe(`dinf`, null, [Ue()]),
  Ue = () => I(`dref`, 0, 0, [M(1)], [We()]),
  We = () => I(`url `, 0, 1),
  Ge = (e) => {
    let t =
      e.compositionTimeOffsetTable.length > 1 ||
      e.compositionTimeOffsetTable.some(
        (e) => e.sampleCompositionTimeOffset !== 0,
      );
    return Oe(`stbl`, null, [
      Ke(e),
      at(e),
      ot(e),
      st(e),
      ct(e),
      lt(e),
      t ? ut(e) : null,
    ]);
  },
  Ke = (e) =>
    I(
      `stsd`,
      0,
      0,
      [M(1)],
      [
        e.info.type === `video`
          ? qe(Ct[e.info.codec], e)
          : nt(Tt[e.info.codec], e),
      ],
    ),
  qe = (e, t) =>
    Oe(
      e,
      [
        [, , , , , ,].fill(0),
        j(1),
        j(0),
        j(0),
        Array(12).fill(0),
        j(t.info.width),
        j(t.info.height),
        M(4718592),
        M(4718592),
        M(0),
        j(1),
        Array(32).fill(0),
        j(24),
        he(65535),
      ],
      [wt[t.info.codec](t), t.info.decoderConfig.colorSpace ? Ze(t) : null],
    ),
  Je = { bt709: 1, bt470bg: 5, smpte170m: 6 },
  Ye = { bt709: 1, smpte170m: 6, "iec61966-2-1": 13 },
  Xe = { rgb: 0, bt709: 1, bt470bg: 5, smpte170m: 6 },
  Ze = (e) =>
    Oe(`colr`, [
      be(`nclx`),
      j(Je[e.info.decoderConfig.colorSpace.primaries]),
      j(Ye[e.info.decoderConfig.colorSpace.transfer]),
      j(Xe[e.info.decoderConfig.colorSpace.matrix]),
      me(!!e.info.decoderConfig.colorSpace.fullRange << 7),
    ]),
  Qe = (e) =>
    e.info.decoderConfig &&
    Oe(`avcC`, [...new Uint8Array(e.info.decoderConfig.description)]),
  $e = (e) =>
    e.info.decoderConfig &&
    Oe(`hvcC`, [...new Uint8Array(e.info.decoderConfig.description)]),
  et = (e) => {
    if (!e.info.decoderConfig) return null;
    let t = e.info.decoderConfig;
    if (!t.colorSpace)
      throw Error(`'colorSpace' is required in the decoder config for VP9.`);
    let n = t.codec.split(`.`),
      r = Number(n[1]),
      i = Number(n[2]),
      a = (Number(n[3]) << 4) + Number(t.colorSpace.fullRange);
    return I(`vpcC`, 1, 0, [me(r), me(i), me(a), me(2), me(2), me(2), j(0)]);
  },
  tt = () => Oe(`av1C`, [129, 0, 0, 0]),
  nt = (e, t) =>
    Oe(
      e,
      [
        [, , , , , ,].fill(0),
        j(1),
        j(0),
        j(0),
        M(0),
        j(t.info.numberOfChannels),
        j(16),
        j(0),
        j(0),
        ve(t.info.sampleRate),
      ],
      [Et[t.info.codec](t)],
    ),
  rt = (e) => {
    let t = new Uint8Array(e.info.decoderConfig.description);
    return I(`esds`, 0, 0, [
      M(58753152),
      me(32 + t.byteLength),
      j(1),
      me(0),
      M(75530368),
      me(18 + t.byteLength),
      me(64),
      me(21),
      ge(0),
      M(130071),
      M(130071),
      M(92307584),
      me(t.byteLength),
      ...t,
      M(0x6808080),
      me(1),
      me(2),
    ]);
  },
  it = (e) => {
    var t;
    let n = 3840,
      r = 0,
      i = (t = e.info.decoderConfig) == null ? void 0 : t.description;
    if (i) {
      if (i.byteLength < 18)
        throw TypeError(
          `Invalid decoder description provided for Opus; must be at least 18 bytes long.`,
        );
      let e = ArrayBuffer.isView(i)
        ? new DataView(i.buffer, i.byteOffset, i.byteLength)
        : new DataView(i);
      ((n = e.getUint16(10, !0)), (r = e.getInt16(14, !0)));
    }
    return Oe(`dOps`, [
      me(0),
      me(e.info.numberOfChannels),
      j(n),
      M(e.info.sampleRate),
      P(r),
      me(0),
    ]);
  },
  at = (e) =>
    I(`stts`, 0, 0, [
      M(e.timeToSampleTable.length),
      e.timeToSampleTable.map((e) => [M(e.sampleCount), M(e.sampleDelta)]),
    ]),
  ot = (e) => {
    if (e.samples.every((e) => e.type === `key`)) return null;
    let t = [...e.samples.entries()].filter(([, e]) => e.type === `key`);
    return I(`stss`, 0, 0, [M(t.length), t.map(([e]) => M(e + 1))]);
  },
  st = (e) =>
    I(`stsc`, 0, 0, [
      M(e.compactlyCodedChunkTable.length),
      e.compactlyCodedChunkTable.map((e) => [
        M(e.firstChunk),
        M(e.samplesPerChunk),
        M(1),
      ]),
    ]),
  ct = (e) =>
    I(`stsz`, 0, 0, [
      M(0),
      M(e.samples.length),
      e.samples.map((e) => M(e.size)),
    ]),
  lt = (e) =>
    e.finalizedChunks.length > 0 && xe(e.finalizedChunks).offset >= 2 ** 32
      ? I(`co64`, 0, 0, [
          M(e.finalizedChunks.length),
          e.finalizedChunks.map((e) => N(e.offset)),
        ])
      : I(`stco`, 0, 0, [
          M(e.finalizedChunks.length),
          e.finalizedChunks.map((e) => M(e.offset)),
        ]),
  ut = (e) =>
    I(`ctts`, 0, 0, [
      M(e.compositionTimeOffsetTable.length),
      e.compositionTimeOffsetTable.map((e) => [
        M(e.sampleCount),
        M(e.sampleCompositionTimeOffset),
      ]),
    ]),
  dt = (e) => Oe(`mvex`, null, e.map(ft)),
  ft = (e) => I(`trex`, 0, 0, [M(e.id), M(1), M(0), M(0), M(0)]),
  pt = (e, t) => Oe(`moof`, null, [mt(e), ...t.map(gt)]),
  mt = (e) => I(`mfhd`, 0, 0, [M(e)]),
  ht = (e) => {
    let t = 0,
      n = 0,
      r = e.type === `delta`;
    return ((n |= +r), (t |= r ? 1 : 2), (t << 24) | (n << 16));
  },
  gt = (e) => Oe(`traf`, null, [_t(e), vt(e), yt(e)]),
  _t = (e) => {
    let t = 0;
    ((t |= 8), (t |= 16), (t |= 32), (t |= 131072));
    let n = e.currentChunk.samples[1] ?? e.currentChunk.samples[0],
      r = {
        duration: n.timescaleUnitsToNextSample,
        size: n.size,
        flags: ht(n),
      };
    return I(`tfhd`, 0, t, [M(e.id), M(r.duration), M(r.size), M(r.flags)]);
  },
  vt = (e) =>
    I(`tfdt`, 1, 0, [N(F(e.currentChunk.startTimestamp, e.timescale))]),
  yt = (e) => {
    let t = e.currentChunk.samples.map((e) => e.timescaleUnitsToNextSample),
      n = e.currentChunk.samples.map((e) => e.size),
      r = e.currentChunk.samples.map(ht),
      i = e.currentChunk.samples.map((t) =>
        F(t.presentationTimestamp - t.decodeTimestamp, e.timescale),
      ),
      a = new Set(t),
      o = new Set(n),
      s = new Set(r),
      c = new Set(i),
      l = s.size === 2 && r[0] !== r[1],
      u = a.size > 1,
      d = o.size > 1,
      f = !l && s.size > 1,
      p = c.size > 1 || [...c].some((e) => e !== 0),
      m = 0;
    return (
      (m |= 1),
      (m |= 4 * l),
      (m |= 256 * u),
      (m |= 512 * d),
      (m |= 1024 * f),
      (m |= 2048 * p),
      I(`trun`, 1, m, [
        M(e.currentChunk.samples.length),
        M(e.currentChunk.offset - e.currentChunk.moofOffset || 0),
        l ? M(r[0]) : [],
        e.currentChunk.samples.map((e, a) => [
          u ? M(t[a]) : [],
          d ? M(n[a]) : [],
          f ? M(r[a]) : [],
          p ? _e(i[a]) : [],
        ]),
      ])
    );
  },
  bt = (e) => Oe(`mfra`, null, [...e.map(xt), St()]),
  xt = (e, t) =>
    I(`tfra`, 1, 0, [
      M(e.id),
      M(63),
      M(e.finalizedChunks.length),
      e.finalizedChunks.map((n) => [
        N(F(n.startTimestamp, e.timescale)),
        N(n.moofOffset),
        M(t + 1),
        M(1),
        M(1),
      ]),
    ]),
  St = () => I(`mfro`, 0, 0, [M(0)]),
  Ct = { avc: `avc1`, hevc: `hvc1`, vp9: `vp09`, av1: `av01` },
  wt = { avc: Qe, hevc: $e, vp9: et, av1: tt },
  Tt = { aac: `mp4a`, opus: `Opus` },
  Et = { aac: rt, opus: it },
  Dt = class {},
  Ot = class extends Dt {
    constructor() {
      (super(...arguments), (this.buffer = null));
    }
  },
  kt = class extends Dt {
    constructor(e) {
      if ((super(), (this.options = e), typeof e != `object`))
        throw TypeError(
          `StreamTarget requires an options object to be passed to its constructor.`,
        );
      if (e.onData) {
        if (typeof e.onData != `function`)
          throw TypeError(`options.onData, when provided, must be a function.`);
        if (e.onData.length < 2)
          throw TypeError(
            `options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.`,
          );
      }
      if (e.chunked !== void 0 && typeof e.chunked != `boolean`)
        throw TypeError(`options.chunked, when provided, must be a boolean.`);
      if (
        e.chunkSize !== void 0 &&
        (!Number.isInteger(e.chunkSize) || e.chunkSize < 1024)
      )
        throw TypeError(
          `options.chunkSize, when provided, must be an integer and not smaller than 1024.`,
        );
    }
  },
  At = class extends Dt {
    constructor(e, t) {
      if (
        (super(),
        (this.stream = e),
        (this.options = t),
        !(e instanceof FileSystemWritableFileStream))
      )
        throw TypeError(
          `FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.`,
        );
      if (t !== void 0 && typeof t != `object`)
        throw TypeError(
          `FileSystemWritableFileStreamTarget's options, when provided, must be an object.`,
        );
      if (
        t &&
        t.chunkSize !== void 0 &&
        (!Number.isInteger(t.chunkSize) || t.chunkSize <= 0)
      )
        throw TypeError(
          `options.chunkSize, when provided, must be a positive integer`,
        );
    }
  },
  jt,
  Mt,
  Nt = class {
    constructor() {
      ((this.pos = 0),
        D(this, jt, new Uint8Array(8)),
        D(this, Mt, new DataView(E(this, jt).buffer)),
        (this.offsets = new WeakMap()));
    }
    seek(e) {
      this.pos = e;
    }
    writeU32(e) {
      (E(this, Mt).setUint32(0, e, !1), this.write(E(this, jt).subarray(0, 4)));
    }
    writeU64(e) {
      (E(this, Mt).setUint32(0, Math.floor(e / 2 ** 32), !1),
        E(this, Mt).setUint32(4, e, !1),
        this.write(E(this, jt).subarray(0, 8)));
    }
    writeAscii(e) {
      for (let t = 0; t < e.length; t++)
        (E(this, Mt).setUint8(t % 8, e.charCodeAt(t)),
          t % 8 == 7 && this.write(E(this, jt)));
      e.length % 8 != 0 && this.write(E(this, jt).subarray(0, e.length % 8));
    }
    writeBox(e) {
      if ((this.offsets.set(e, this.pos), e.contents && !e.children))
        (this.writeBoxHeader(e, e.size ?? e.contents.byteLength + 8),
          this.write(e.contents));
      else {
        let t = this.pos;
        if (
          (this.writeBoxHeader(e, 0),
          e.contents && this.write(e.contents),
          e.children)
        )
          for (let t of e.children) t && this.writeBox(t);
        let n = this.pos,
          r = e.size ?? n - t;
        (this.seek(t), this.writeBoxHeader(e, r), this.seek(n));
      }
    }
    writeBoxHeader(e, t) {
      (this.writeU32(e.largeSize ? 1 : t),
        this.writeAscii(e.type),
        e.largeSize && this.writeU64(t));
    }
    measureBoxHeader(e) {
      return 8 + (e.largeSize ? 8 : 0);
    }
    patchBox(e) {
      let t = this.pos;
      (this.seek(this.offsets.get(e)), this.writeBox(e), this.seek(t));
    }
    measureBox(e) {
      if (e.contents && !e.children)
        return this.measureBoxHeader(e) + e.contents.byteLength;
      {
        let t = this.measureBoxHeader(e);
        if ((e.contents && (t += e.contents.byteLength), e.children))
          for (let n of e.children) n && (t += this.measureBox(n));
        return t;
      }
    }
  };
((jt = new WeakMap()), (Mt = new WeakMap()));
var Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt = class extends Nt {
    constructor(e) {
      (super(),
        D(this, Rt),
        D(this, Pt, void 0),
        D(this, Ft, new ArrayBuffer(2 ** 16)),
        D(this, It, new Uint8Array(E(this, Ft))),
        D(this, Lt, 0),
        O(this, Pt, e));
    }
    write(e) {
      (k(this, Rt, zt).call(this, this.pos + e.byteLength),
        E(this, It).set(e, this.pos),
        (this.pos += e.byteLength),
        O(this, Lt, Math.max(E(this, Lt), this.pos)));
    }
    finalize() {
      (k(this, Rt, zt).call(this, this.pos),
        (E(this, Pt).buffer = E(this, Ft).slice(
          0,
          Math.max(E(this, Lt), this.pos),
        )));
    }
  };
((Pt = new WeakMap()),
  (Ft = new WeakMap()),
  (It = new WeakMap()),
  (Lt = new WeakMap()),
  (Rt = new WeakSet()),
  (zt = function (e) {
    let t = E(this, Ft).byteLength;
    for (; t < e;) t *= 2;
    if (t === E(this, Ft).byteLength) return;
    let n = new ArrayBuffer(t),
      r = new Uint8Array(n);
    (r.set(E(this, It), 0), O(this, Ft, n), O(this, It, r));
  }));
var Vt = 2 ** 24,
  Ht = 2,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  L,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn = class extends Nt {
    constructor(e) {
      var t, n;
      (super(),
        D(this, L),
        D(this, Yt),
        D(this, Zt),
        D(this, $t),
        D(this, Ut, void 0),
        D(this, Wt, []),
        D(this, Gt, void 0),
        D(this, Kt, void 0),
        D(this, qt, []),
        O(this, Ut, e),
        O(this, Gt, ((t = e.options) == null ? void 0 : t.chunked) ?? !1),
        O(this, Kt, ((n = e.options) == null ? void 0 : n.chunkSize) ?? Vt));
    }
    write(e) {
      (E(this, Wt).push({ data: e.slice(), start: this.pos }),
        (this.pos += e.byteLength));
    }
    flush() {
      if (E(this, Wt).length === 0) return;
      let e = [],
        t = [...E(this, Wt)].sort((e, t) => e.start - t.start);
      e.push({ start: t[0].start, size: t[0].data.byteLength });
      for (let n = 1; n < t.length; n++) {
        let r = e[e.length - 1],
          i = t[n];
        i.start <= r.start + r.size
          ? (r.size = Math.max(r.size, i.start + i.data.byteLength - r.start))
          : e.push({ start: i.start, size: i.data.byteLength });
      }
      for (let t of e) {
        t.data = new Uint8Array(t.size);
        for (let e of E(this, Wt))
          t.start <= e.start &&
            e.start < t.start + t.size &&
            t.data.set(e.data, e.start - t.start);
        if (E(this, Gt))
          (k(this, L, Jt).call(this, t.data, t.start),
            k(this, $t, en).call(this));
        else {
          var n, r;
          (n = (r = E(this, Ut).options).onData) == null ||
            n.call(r, t.data, t.start);
        }
      }
      E(this, Wt).length = 0;
    }
    finalize() {
      E(this, Gt) && k(this, $t, en).call(this, !0);
    }
  };
((Ut = new WeakMap()),
  (Wt = new WeakMap()),
  (Gt = new WeakMap()),
  (Kt = new WeakMap()),
  (qt = new WeakMap()),
  (L = new WeakSet()),
  (Jt = function (e, t) {
    let n = E(this, qt).findIndex(
      (e) => e.start <= t && t < e.start + E(this, Kt),
    );
    n === -1 && (n = k(this, Zt, Qt).call(this, t));
    let r = E(this, qt)[n],
      i = t - r.start,
      a = e.subarray(0, Math.min(E(this, Kt) - i, e.byteLength));
    r.data.set(a, i);
    let o = { start: i, end: i + a.byteLength };
    if (
      (k(this, Yt, Xt).call(this, r, o),
      r.written[0].start === 0 &&
        r.written[0].end === E(this, Kt) &&
        (r.shouldFlush = !0),
      E(this, qt).length > Ht)
    ) {
      for (let e = 0; e < E(this, qt).length - 1; e++)
        E(this, qt)[e].shouldFlush = !0;
      k(this, $t, en).call(this);
    }
    a.byteLength < e.byteLength &&
      k(this, L, Jt).call(this, e.subarray(a.byteLength), t + a.byteLength);
  }),
  (Yt = new WeakSet()),
  (Xt = function (e, t) {
    let n = 0,
      r = e.written.length - 1,
      i = -1;
    for (; n <= r;) {
      let a = Math.floor(n + (r - n + 1) / 2);
      e.written[a].start <= t.start ? ((n = a + 1), (i = a)) : (r = a - 1);
    }
    for (
      e.written.splice(i + 1, 0, t),
        (i === -1 || e.written[i].end < t.start) && i++;
      i < e.written.length - 1 && e.written[i].end >= e.written[i + 1].start;
    )
      ((e.written[i].end = Math.max(e.written[i].end, e.written[i + 1].end)),
        e.written.splice(i + 1, 1));
  }),
  (Zt = new WeakSet()),
  (Qt = function (e) {
    let t = {
      start: Math.floor(e / E(this, Kt)) * E(this, Kt),
      data: new Uint8Array(E(this, Kt)),
      written: [],
      shouldFlush: !1,
    };
    return (
      E(this, qt).push(t),
      E(this, qt).sort((e, t) => e.start - t.start),
      E(this, qt).indexOf(t)
    );
  }),
  ($t = new WeakSet()),
  (en = function (e = !1) {
    for (let r = 0; r < E(this, qt).length; r++) {
      let i = E(this, qt)[r];
      if (i.shouldFlush || e) {
        for (let e of i.written) {
          var t, n;
          (t = (n = E(this, Ut).options).onData) == null ||
            t.call(n, i.data.subarray(e.start, e.end), i.start + e.start);
        }
        E(this, qt).splice(r--, 1);
      }
    }
  }));
var nn = class extends tn {
    constructor(e) {
      var t;
      super(
        new kt({
          onData: (t, n) =>
            e.stream.write({ type: `write`, data: t, position: n }),
          chunked: !0,
          chunkSize: (t = e.options) == null ? void 0 : t.chunkSize,
        }),
      );
    }
  },
  rn = 1e3,
  an = [`avc`, `hevc`, `vp9`, `av1`],
  on = [`aac`, `opus`],
  sn = 0x7c25b080,
  cn = [`strict`, `offset`, `cross-track-offset`],
  R,
  z,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un = class {
    constructor(e) {
      if (
        (D(this, yn),
        D(this, xn),
        D(this, Cn),
        D(this, Tn),
        D(this, Dn),
        D(this, kn),
        D(this, jn),
        D(this, Nn),
        D(this, Fn),
        D(this, Ln),
        D(this, zn),
        D(this, Vn),
        D(this, R, void 0),
        D(this, z, void 0),
        D(this, ln, void 0),
        D(this, un, void 0),
        D(this, dn, null),
        D(this, fn, null),
        D(this, pn, Math.floor(Date.now() / 1e3) + sn),
        D(this, mn, []),
        D(this, hn, 1),
        D(this, gn, []),
        D(this, _n, []),
        D(this, vn, !1),
        k(this, yn, bn).call(this, e),
        (e.video = Ee(e.video)),
        (e.audio = Ee(e.audio)),
        (e.fastStart = Ee(e.fastStart)),
        (this.target = e.target),
        O(this, R, { firstTimestampBehavior: `strict`, ...e }),
        e.target instanceof Ot)
      )
        O(this, z, new Bt(e.target));
      else if (e.target instanceof kt) O(this, z, new tn(e.target));
      else if (e.target instanceof At) O(this, z, new nn(e.target));
      else throw Error(`Invalid target: ${e.target}`);
      (k(this, Tn, En).call(this), k(this, xn, Sn).call(this));
    }
    addVideoChunk(e, t, n, r) {
      if (!(e instanceof EncodedVideoChunk))
        throw TypeError(
          `addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.`,
        );
      if (t && typeof t != `object`)
        throw TypeError(
          `addVideoChunk's second argument (meta), when provided, must be an object.`,
        );
      if (n !== void 0 && (!Number.isFinite(n) || n < 0))
        throw TypeError(
          `addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.`,
        );
      if (r !== void 0 && !Number.isFinite(r))
        throw TypeError(
          `addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.`,
        );
      let i = new Uint8Array(e.byteLength);
      (e.copyTo(i),
        this.addVideoChunkRaw(i, e.type, n ?? e.timestamp, e.duration, t, r));
    }
    addVideoChunkRaw(e, t, n, r, i, a) {
      if (!(e instanceof Uint8Array))
        throw TypeError(
          `addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.`,
        );
      if (t !== `key` && t !== `delta`)
        throw TypeError(
          `addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.`,
        );
      if (!Number.isFinite(n) || n < 0)
        throw TypeError(
          `addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.`,
        );
      if (!Number.isFinite(r) || r < 0)
        throw TypeError(
          `addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.`,
        );
      if (i && typeof i != `object`)
        throw TypeError(
          `addVideoChunkRaw's fifth argument (meta), when provided, must be an object.`,
        );
      if (a !== void 0 && !Number.isFinite(a))
        throw TypeError(
          `addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.`,
        );
      if ((k(this, Vn, Hn).call(this), !E(this, R).video))
        throw Error(`No video track declared.`);
      if (
        typeof E(this, R).fastStart == `object` &&
        E(this, dn).samples.length === E(this, R).fastStart.expectedVideoChunks
      )
        throw Error(
          `Cannot add more video chunks than specified in 'fastStart' (${E(this, R).fastStart.expectedVideoChunks}).`,
        );
      let o = k(this, kn, An).call(this, E(this, dn), e, t, n, r, i, a);
      if (E(this, R).fastStart === `fragmented` && E(this, fn)) {
        for (
          ;
          E(this, _n).length > 0 &&
          E(this, _n)[0].decodeTimestamp <= o.decodeTimestamp;
        ) {
          let e = E(this, _n).shift();
          k(this, jn, Mn).call(this, E(this, fn), e);
        }
        o.decodeTimestamp <= E(this, fn).lastDecodeTimestamp
          ? k(this, jn, Mn).call(this, E(this, dn), o)
          : E(this, gn).push(o);
      } else k(this, jn, Mn).call(this, E(this, dn), o);
    }
    addAudioChunk(e, t, n) {
      if (!(e instanceof EncodedAudioChunk))
        throw TypeError(
          `addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.`,
        );
      if (t && typeof t != `object`)
        throw TypeError(
          `addAudioChunk's second argument (meta), when provided, must be an object.`,
        );
      if (n !== void 0 && (!Number.isFinite(n) || n < 0))
        throw TypeError(
          `addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.`,
        );
      let r = new Uint8Array(e.byteLength);
      (e.copyTo(r),
        this.addAudioChunkRaw(r, e.type, n ?? e.timestamp, e.duration, t));
    }
    addAudioChunkRaw(e, t, n, r, i) {
      if (!(e instanceof Uint8Array))
        throw TypeError(
          `addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.`,
        );
      if (t !== `key` && t !== `delta`)
        throw TypeError(
          `addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.`,
        );
      if (!Number.isFinite(n) || n < 0)
        throw TypeError(
          `addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.`,
        );
      if (!Number.isFinite(r) || r < 0)
        throw TypeError(
          `addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.`,
        );
      if (i && typeof i != `object`)
        throw TypeError(
          `addAudioChunkRaw's fifth argument (meta), when provided, must be an object.`,
        );
      if ((k(this, Vn, Hn).call(this), !E(this, R).audio))
        throw Error(`No audio track declared.`);
      if (
        typeof E(this, R).fastStart == `object` &&
        E(this, fn).samples.length === E(this, R).fastStart.expectedAudioChunks
      )
        throw Error(
          `Cannot add more audio chunks than specified in 'fastStart' (${E(this, R).fastStart.expectedAudioChunks}).`,
        );
      let a = k(this, kn, An).call(this, E(this, fn), e, t, n, r, i);
      if (E(this, R).fastStart === `fragmented` && E(this, dn)) {
        for (
          ;
          E(this, gn).length > 0 &&
          E(this, gn)[0].decodeTimestamp <= a.decodeTimestamp;
        ) {
          let e = E(this, gn).shift();
          k(this, jn, Mn).call(this, E(this, dn), e);
        }
        a.decodeTimestamp <= E(this, dn).lastDecodeTimestamp
          ? k(this, jn, Mn).call(this, E(this, fn), a)
          : E(this, _n).push(a);
      } else k(this, jn, Mn).call(this, E(this, fn), a);
    }
    finalize() {
      if (E(this, vn)) throw Error(`Cannot finalize a muxer more than once.`);
      if (E(this, R).fastStart === `fragmented`) {
        for (let e of E(this, gn)) k(this, jn, Mn).call(this, E(this, dn), e);
        for (let e of E(this, _n)) k(this, jn, Mn).call(this, E(this, fn), e);
        k(this, Ln, Rn).call(this, !1);
      } else
        (E(this, dn) && k(this, Fn, In).call(this, E(this, dn)),
          E(this, fn) && k(this, Fn, In).call(this, E(this, fn)));
      let e = [E(this, dn), E(this, fn)].filter(Boolean);
      if (E(this, R).fastStart === `in-memory`) {
        let t;
        for (let n = 0; n < 2; n++) {
          let n = Me(e, E(this, pn)),
            r = E(this, z).measureBox(n);
          t = E(this, z).measureBox(E(this, un));
          let i = E(this, z).pos + r + t;
          for (let e of E(this, mn)) {
            e.offset = i;
            for (let { data: n } of e.samples)
              ((i += n.byteLength), (t += n.byteLength));
          }
          if (i < 2 ** 32) break;
          t >= 2 ** 32 && (E(this, un).largeSize = !0);
        }
        let n = Me(e, E(this, pn));
        (E(this, z).writeBox(n),
          (E(this, un).size = t),
          E(this, z).writeBox(E(this, un)));
        for (let e of E(this, mn))
          for (let t of e.samples) (E(this, z).write(t.data), (t.data = null));
      } else if (E(this, R).fastStart === `fragmented`) {
        let t = E(this, z).pos,
          n = bt(e);
        E(this, z).writeBox(n);
        let r = E(this, z).pos - t;
        (E(this, z).seek(E(this, z).pos - 4), E(this, z).writeU32(r));
      } else {
        let t = E(this, z).offsets.get(E(this, un)),
          n = E(this, z).pos - t;
        ((E(this, un).size = n),
          (E(this, un).largeSize = n >= 2 ** 32),
          E(this, z).patchBox(E(this, un)));
        let r = Me(e, E(this, pn));
        if (typeof E(this, R).fastStart == `object`) {
          (E(this, z).seek(E(this, ln)), E(this, z).writeBox(r));
          let e = t - E(this, z).pos;
          E(this, z).writeBox(je(e));
        } else E(this, z).writeBox(r);
      }
      (k(this, zn, Bn).call(this), E(this, z).finalize(), O(this, vn, !0));
    }
  };
((R = new WeakMap()),
  (z = new WeakMap()),
  (ln = new WeakMap()),
  (un = new WeakMap()),
  (dn = new WeakMap()),
  (fn = new WeakMap()),
  (pn = new WeakMap()),
  (mn = new WeakMap()),
  (hn = new WeakMap()),
  (gn = new WeakMap()),
  (_n = new WeakMap()),
  (vn = new WeakMap()),
  (yn = new WeakSet()),
  (bn = function (e) {
    if (typeof e != `object`)
      throw TypeError(
        `The muxer requires an options object to be passed to its constructor.`,
      );
    if (!(e.target instanceof Dt))
      throw TypeError(`The target must be provided and an instance of Target.`);
    if (e.video) {
      if (!an.includes(e.video.codec))
        throw TypeError(`Unsupported video codec: ${e.video.codec}`);
      if (!Number.isInteger(e.video.width) || e.video.width <= 0)
        throw TypeError(
          `Invalid video width: ${e.video.width}. Must be a positive integer.`,
        );
      if (!Number.isInteger(e.video.height) || e.video.height <= 0)
        throw TypeError(
          `Invalid video height: ${e.video.height}. Must be a positive integer.`,
        );
      let t = e.video.rotation;
      if (typeof t == `number` && ![0, 90, 180, 270].includes(t))
        throw TypeError(
          `Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`,
        );
      if (
        Array.isArray(t) &&
        (t.length !== 9 || t.some((e) => typeof e != `number`))
      )
        throw TypeError(`Invalid video transformation matrix: ${t.join()}`);
      if (
        e.video.frameRate !== void 0 &&
        (!Number.isInteger(e.video.frameRate) || e.video.frameRate <= 0)
      )
        throw TypeError(
          `Invalid video frame rate: ${e.video.frameRate}. Must be a positive integer.`,
        );
    }
    if (e.audio) {
      if (!on.includes(e.audio.codec))
        throw TypeError(`Unsupported audio codec: ${e.audio.codec}`);
      if (
        !Number.isInteger(e.audio.numberOfChannels) ||
        e.audio.numberOfChannels <= 0
      )
        throw TypeError(
          `Invalid number of audio channels: ${e.audio.numberOfChannels}. Must be a positive integer.`,
        );
      if (!Number.isInteger(e.audio.sampleRate) || e.audio.sampleRate <= 0)
        throw TypeError(
          `Invalid audio sample rate: ${e.audio.sampleRate}. Must be a positive integer.`,
        );
    }
    if (e.firstTimestampBehavior && !cn.includes(e.firstTimestampBehavior))
      throw TypeError(
        `Invalid first timestamp behavior: ${e.firstTimestampBehavior}`,
      );
    if (typeof e.fastStart == `object`) {
      if (e.video) {
        if (e.fastStart.expectedVideoChunks === void 0)
          throw TypeError(
            `'fastStart' is an object but is missing property 'expectedVideoChunks'.`,
          );
        if (
          !Number.isInteger(e.fastStart.expectedVideoChunks) ||
          e.fastStart.expectedVideoChunks < 0
        )
          throw TypeError(
            `'expectedVideoChunks' must be a non-negative integer.`,
          );
      }
      if (e.audio) {
        if (e.fastStart.expectedAudioChunks === void 0)
          throw TypeError(
            `'fastStart' is an object but is missing property 'expectedAudioChunks'.`,
          );
        if (
          !Number.isInteger(e.fastStart.expectedAudioChunks) ||
          e.fastStart.expectedAudioChunks < 0
        )
          throw TypeError(
            `'expectedAudioChunks' must be a non-negative integer.`,
          );
      }
    } else if (![!1, `in-memory`, `fragmented`].includes(e.fastStart))
      throw TypeError(
        `'fastStart' option must be false, 'in-memory', 'fragmented' or an object.`,
      );
    if (
      e.minFragmentDuration !== void 0 &&
      (!Number.isFinite(e.minFragmentDuration) || e.minFragmentDuration < 0)
    )
      throw TypeError(`'minFragmentDuration' must be a non-negative number.`);
  }),
  (xn = new WeakSet()),
  (Sn = function () {
    var e;
    if (
      (E(this, z).writeBox(
        ke({
          holdsAvc:
            ((e = E(this, R).video) == null ? void 0 : e.codec) === `avc`,
          fragmented: E(this, R).fastStart === `fragmented`,
        }),
      ),
      O(this, ln, E(this, z).pos),
      E(this, R).fastStart === `in-memory`)
    )
      O(this, un, Ae(!1));
    else if (E(this, R).fastStart !== `fragmented`) {
      if (typeof E(this, R).fastStart == `object`) {
        let e = k(this, Cn, wn).call(this);
        E(this, z).seek(E(this, z).pos + e);
      }
      (O(this, un, Ae(!0)), E(this, z).writeBox(E(this, un)));
    }
    k(this, zn, Bn).call(this);
  }),
  (Cn = new WeakSet()),
  (wn = function () {
    if (typeof E(this, R).fastStart != `object`) return;
    let e = 0,
      t = [
        E(this, R).fastStart.expectedVideoChunks,
        E(this, R).fastStart.expectedAudioChunks,
      ];
    for (let n of t)
      n &&
        ((e += 8 * Math.ceil((2 / 3) * n)),
        (e += 4 * n),
        (e += 12 * Math.ceil((2 / 3) * n)),
        (e += 4 * n),
        (e += 8 * n));
    return (e += 4096);
  }),
  (Tn = new WeakSet()),
  (En = function () {
    if (
      (E(this, R).video &&
        O(this, dn, {
          id: 1,
          info: {
            type: `video`,
            codec: E(this, R).video.codec,
            width: E(this, R).video.width,
            height: E(this, R).video.height,
            rotation: E(this, R).video.rotation ?? 0,
            decoderConfig: null,
          },
          timescale: E(this, R).video.frameRate ?? 57600,
          samples: [],
          finalizedChunks: [],
          currentChunk: null,
          firstDecodeTimestamp: void 0,
          lastDecodeTimestamp: -1,
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          compactlyCodedChunkTable: [],
        }),
      E(this, R).audio &&
        (O(this, fn, {
          id: E(this, R).video ? 2 : 1,
          info: {
            type: `audio`,
            codec: E(this, R).audio.codec,
            numberOfChannels: E(this, R).audio.numberOfChannels,
            sampleRate: E(this, R).audio.sampleRate,
            decoderConfig: null,
          },
          timescale: E(this, R).audio.sampleRate,
          samples: [],
          finalizedChunks: [],
          currentChunk: null,
          firstDecodeTimestamp: void 0,
          lastDecodeTimestamp: -1,
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          compactlyCodedChunkTable: [],
        }),
        E(this, R).audio.codec === `aac`))
    ) {
      let e = k(this, Dn, On).call(
        this,
        2,
        E(this, R).audio.sampleRate,
        E(this, R).audio.numberOfChannels,
      );
      E(this, fn).info.decoderConfig = {
        codec: E(this, R).audio.codec,
        description: e,
        numberOfChannels: E(this, R).audio.numberOfChannels,
        sampleRate: E(this, R).audio.sampleRate,
      };
    }
  }),
  (Dn = new WeakSet()),
  (On = function (e, t, n) {
    let r = [
        96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025,
        8e3, 7350,
      ].indexOf(t),
      i = n,
      a = ``;
    ((a += e.toString(2).padStart(5, `0`)),
      (a += r.toString(2).padStart(4, `0`)),
      r === 15 && (a += t.toString(2).padStart(24, `0`)),
      (a += i.toString(2).padStart(4, `0`)));
    let o = Math.ceil(a.length / 8) * 8;
    a = a.padEnd(o, `0`);
    let s = new Uint8Array(a.length / 8);
    for (let e = 0; e < a.length; e += 8)
      s[e / 8] = parseInt(a.slice(e, e + 8), 2);
    return s;
  }),
  (kn = new WeakSet()),
  (An = function (e, t, n, r, i, a, o) {
    let s = r / 1e6,
      c = (r - (o ?? 0)) / 1e6,
      l = i / 1e6,
      u = k(this, Nn, Pn).call(this, s, c, e);
    return (
      (s = u.presentationTimestamp),
      (c = u.decodeTimestamp),
      a != null &&
        a.decoderConfig &&
        (e.info.decoderConfig === null
          ? (e.info.decoderConfig = a.decoderConfig)
          : Object.assign(e.info.decoderConfig, a.decoderConfig)),
      {
        presentationTimestamp: s,
        decodeTimestamp: c,
        duration: l,
        data: t,
        size: t.byteLength,
        type: n,
        timescaleUnitsToNextSample: F(l, e.timescale),
      }
    );
  }),
  (jn = new WeakSet()),
  (Mn = function (e, t) {
    E(this, R).fastStart !== `fragmented` && e.samples.push(t);
    let n = F(t.presentationTimestamp - t.decodeTimestamp, e.timescale);
    if (e.lastTimescaleUnits !== null) {
      let r = F(t.decodeTimestamp, e.timescale, !1),
        i = Math.round(r - e.lastTimescaleUnits);
      if (
        ((e.lastTimescaleUnits += i),
        (e.lastSample.timescaleUnitsToNextSample = i),
        E(this, R).fastStart !== `fragmented`)
      ) {
        let t = xe(e.timeToSampleTable);
        t.sampleCount === 1
          ? ((t.sampleDelta = i), t.sampleCount++)
          : t.sampleDelta === i
            ? t.sampleCount++
            : (t.sampleCount--,
              e.timeToSampleTable.push({ sampleCount: 2, sampleDelta: i }));
        let r = xe(e.compositionTimeOffsetTable);
        r.sampleCompositionTimeOffset === n
          ? r.sampleCount++
          : e.compositionTimeOffsetTable.push({
              sampleCount: 1,
              sampleCompositionTimeOffset: n,
            });
      }
    } else
      ((e.lastTimescaleUnits = 0),
        E(this, R).fastStart !== `fragmented` &&
          (e.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: F(t.duration, e.timescale),
          }),
          e.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: n,
          })));
    e.lastSample = t;
    let r = !1;
    if (!e.currentChunk) r = !0;
    else {
      let n = t.presentationTimestamp - e.currentChunk.startTimestamp;
      if (E(this, R).fastStart === `fragmented`) {
        let i = E(this, dn) ?? E(this, fn),
          a = E(this, R).minFragmentDuration ?? 1;
        e === i &&
          t.type === `key` &&
          n >= a &&
          ((r = !0), k(this, Ln, Rn).call(this));
      } else r = n >= 0.5;
    }
    (r &&
      (e.currentChunk && k(this, Fn, In).call(this, e),
      (e.currentChunk = {
        startTimestamp: t.presentationTimestamp,
        samples: [],
      })),
      e.currentChunk.samples.push(t));
  }),
  (Nn = new WeakSet()),
  (Pn = function (e, t, n) {
    let r = E(this, R).firstTimestampBehavior === `strict`,
      i = n.lastDecodeTimestamp === -1;
    if (r && i && t !== 0)
      throw Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);
    if (
      E(this, R).firstTimestampBehavior === `offset` ||
      E(this, R).firstTimestampBehavior === `cross-track-offset`
    ) {
      n.firstDecodeTimestamp === void 0 && (n.firstDecodeTimestamp = t);
      let r;
      if (E(this, R).firstTimestampBehavior === `offset`)
        r = n.firstDecodeTimestamp;
      else {
        var a, o;
        r = Math.min(
          ((a = E(this, dn)) == null ? void 0 : a.firstDecodeTimestamp) ??
            1 / 0,
          ((o = E(this, fn)) == null ? void 0 : o.firstDecodeTimestamp) ??
            1 / 0,
        );
      }
      ((t -= r), (e -= r));
    }
    if (t < n.lastDecodeTimestamp)
      throw Error(
        `Timestamps must be monotonically increasing (DTS went from ${n.lastDecodeTimestamp * 1e6} to ${t * 1e6}).`,
      );
    return (
      (n.lastDecodeTimestamp = t),
      { presentationTimestamp: e, decodeTimestamp: t }
    );
  }),
  (Fn = new WeakSet()),
  (In = function (e) {
    if (E(this, R).fastStart === `fragmented`)
      throw Error(
        `Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.`,
      );
    if (e.currentChunk) {
      if (
        (e.finalizedChunks.push(e.currentChunk),
        E(this, mn).push(e.currentChunk),
        (e.compactlyCodedChunkTable.length === 0 ||
          xe(e.compactlyCodedChunkTable).samplesPerChunk !==
            e.currentChunk.samples.length) &&
          e.compactlyCodedChunkTable.push({
            firstChunk: e.finalizedChunks.length,
            samplesPerChunk: e.currentChunk.samples.length,
          }),
        E(this, R).fastStart === `in-memory`)
      )
        e.currentChunk.offset = 0;
      else {
        e.currentChunk.offset = E(this, z).pos;
        for (let t of e.currentChunk.samples)
          (E(this, z).write(t.data), (t.data = null));
        k(this, zn, Bn).call(this);
      }
    }
  }),
  (Ln = new WeakSet()),
  (Rn = function (e = !0) {
    if (E(this, R).fastStart !== `fragmented`)
      throw Error(
        `Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.`,
      );
    let t = [E(this, dn), E(this, fn)].filter((e) => e && e.currentChunk);
    if (t.length === 0) return;
    let n = fe(this, hn)._++;
    if (n === 1) {
      let e = Me(t, E(this, pn), !0);
      E(this, z).writeBox(e);
    }
    let r = E(this, z).pos,
      i = pt(n, t);
    E(this, z).writeBox(i);
    {
      let e = Ae(!1),
        n = 0;
      for (let e of t) for (let t of e.currentChunk.samples) n += t.size;
      let r = E(this, z).measureBox(e) + n;
      (r >= 2 ** 32 && ((e.largeSize = !0), (r = E(this, z).measureBox(e) + n)),
        (e.size = r),
        E(this, z).writeBox(e));
    }
    for (let e of t) {
      ((e.currentChunk.offset = E(this, z).pos),
        (e.currentChunk.moofOffset = r));
      for (let t of e.currentChunk.samples)
        (E(this, z).write(t.data), (t.data = null));
    }
    let a = E(this, z).pos;
    E(this, z).seek(E(this, z).offsets.get(i));
    let o = pt(n, t);
    (E(this, z).writeBox(o), E(this, z).seek(a));
    for (let e of t)
      (e.finalizedChunks.push(e.currentChunk),
        E(this, mn).push(e.currentChunk),
        (e.currentChunk = null));
    e && k(this, zn, Bn).call(this);
  }),
  (zn = new WeakSet()),
  (Bn = function () {
    E(this, z) instanceof tn && E(this, z).flush();
  }),
  (Vn = new WeakSet()),
  (Hn = function () {
    if (E(this, vn))
      throw Error(
        `Cannot add new video or audio chunks after the file has been finalized.`,
      );
  }));
var Wn = [
    {
      code: `urdu`,
      label: `Urdu`,
      native: `اردو`,
      rtl: !0,
      defaultFont: `Noto Nastaliq Urdu`,
    },
    {
      code: `hindi`,
      label: `Hindi`,
      native: `हिन्दी`,
      rtl: !1,
      defaultFont: `Noto Sans Devanagari`,
    },
    {
      code: `english`,
      label: `English`,
      native: `English`,
      rtl: !1,
      defaultFont: `Poppins`,
    },
    {
      code: `romanurdu`,
      label: `Roman Urdu (Urdu speech, Roman letters)`,
      native: `Roman Urdu`,
      rtl: !1,
      defaultFont: `Poppins`,
      hinglish: !0,
      asr: `urdu`,
    },
    {
      code: `hinglish`,
      label: `Hinglish (Hindi speech, Roman letters)`,
      native: `Hinglish`,
      rtl: !1,
      defaultFont: `Poppins`,
      hinglish: !0,
    },
    {
      code: `punjabi`,
      label: `Punjabi`,
      native: `ਪੰਜਾਬੀ`,
      rtl: !1,
      defaultFont: `Noto Sans Gurmukhi`,
    },
    {
      code: `bengali`,
      label: `Bengali`,
      native: `বাংলা`,
      rtl: !1,
      defaultFont: `Noto Sans Bengali`,
    },
    {
      code: `tamil`,
      label: `Tamil`,
      native: `தமிழ்`,
      rtl: !1,
      defaultFont: `Noto Sans Tamil`,
    },
    {
      code: `arabic`,
      label: `Arabic`,
      native: `العربية`,
      rtl: !0,
      defaultFont: `Noto Naskh Arabic`,
    },
    {
      code: `pashto`,
      label: `Pashto`,
      native: `پښتو`,
      rtl: !0,
      defaultFont: `Noto Naskh Arabic`,
    },
    {
      code: `sindhi`,
      label: `Sindhi`,
      native: `سنڌي`,
      rtl: !0,
      defaultFont: `Noto Naskh Arabic`,
    },
    {
      code: `auto`,
      label: `Auto-detect`,
      native: `Auto`,
      rtl: !1,
      defaultFont: `Poppins`,
    },
  ],
  Gn = (e) => Wn.find((t) => t.code === e) ?? Wn[2],
  Kn = /[֐-ࣿיִ-﷿ﹰ-﻿]/,
  qn = (e) => {
    for (let t of e) {
      if (Kn.test(t)) return `rtl`;
      if (/[A-Za-zऀ-෿]/.test(t)) return `ltr`;
    }
    return `ltr`;
  },
  Jn,
  Yn = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)),
  Xn = (e) => 1 - (1 - e) ** 3,
  Zn = (e) => 1 + 2.70158 * (e - 1) ** 3 + 1.70158 * (e - 1) ** 2,
  Qn = (e) => {
    let t = 7.5625,
      n = 2.75;
    return e < 1 / n
      ? t * e * e
      : e < 2 / n
        ? t * (e -= 1.5 / n) * e + 0.75
        : e < 2.5 / n
          ? t * (e -= 2.25 / n) * e + 0.9375
          : t * (e -= 2.625 / n) * e + 0.984375;
  },
  $n = (e) =>
    e <= 0
      ? 0
      : e >= 1
        ? 1
        : 2 ** (-10 * e) * Math.sin((e * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
  er = (e) => {
    let t = Math.sin(e * 12.9898) * 43758.5453;
    return t - Math.floor(t);
  },
  tr = `"Noto Naskh Arabic", "Noto Sans Devanagari", "Noto Sans Bengali", "Noto Sans Tamil", "Noto Sans Gurmukhi", sans-serif`,
  nr = (e, t, n = `normal`) => {
    let r = n === `key`,
      i = r && e.keyFont ? e.keyFont : e.font;
    return `${(r ? e.keyItalic : e.italic) ? `italic ` : ``}${e.fontWeight} ${t}px "${i}", ${tr}`;
  },
  rr = (e) => /[A-Za-zऀ-෿]/.test(e),
  ir = (e) => /[֐-ࣿיִ-﷿ﹰ-﻿]/.test(e);
function ar(e) {
  return ir(e) ? `rtl` : rr(e) ? `ltr` : `neutral`;
}
function or(e, t) {
  let n = /^#?([0-9a-f]{6})$/i.exec(e);
  if (!n) return e;
  let r = parseInt(n[1], 16);
  return `rgba(${(r >> 16) & 255},${(r >> 8) & 255},${r & 255},${t})`;
}
function sr(e, t) {
  let n = /^#?([0-9a-f]{6})$/i.exec(e);
  if (!n) return e;
  let r = parseInt(n[1], 16),
    i = t < 0 ? 0 : 255,
    a = Math.abs(t),
    o = (e) => Math.round(e + (i - e) * a);
  return `rgb(${o((r >> 16) & 255)},${o((r >> 8) & 255)},${o(r & 255)})`;
}
var cr = new Set(
    `ek ki ka ke ko se me mein mai main hai hain tha thi the ho hu hoon hun aur ya jo jis jiski jiske jisko ye yeh woh wo is us in un to toh bhi hi par pe pr ne na nahi nhi nahin kya kyun kyunki ja jaa raha rahi rahe aap aapke aapko aapki aapka hum hamari hamare hamara mera meri mere tum tera teri tere uska uski uske apna apni apne tak liye lye kuch koi bohat bahut abhi phir fir jab tab agar lekin magar sath saath wala wali wale kar karna kare karte karta karti kiya hoga hogi honge gaya gayi gaye lo le de di diya ab yahan wahan jaise aise waise itna utna kaise kab kahan the a an and or but of to in on at for with is are was were be been it this that i you we they he she my your our so as if by from do does did have has had will would can could just very not no am its them his her me us`.split(
      ` `,
    ),
  ),
  lr = new Set(
    `کا کی کے کو سے میں اور یہ وہ ہے ہیں تھا تھی تھے کہ جو پر نے بھی تو ایک اس ان ہم آپ का की के को से में और यह वह है हैं था थी थे कि जो पर ने भी तो एक کیا نہیں اپنے لیے ہو ہوں گا گی گے`.split(
      ` `,
    ),
  ),
  ur = (e) => e.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ``);
function dr(e) {
  let t = ur(e);
  return !t || cr.has(t) || lr.has(t)
    ? `filler`
    : Array.from(t).length >= 4
      ? `key`
      : `normal`;
}
var fr = (e, t) => (t.roleMode === `off` ? `normal` : (e.role ?? dr(e.text))),
  pr = (e, t) =>
    e.roleMode === `off`
      ? 1
      : t === `key`
        ? e.keyScale
        : t === `filler`
          ? e.fillerScale
          : e.normalScale,
  mr = new Map();
function hr(e, t, n) {
  let r = nr(t, 100, n),
    i = mr.get(r);
  if (i !== void 0) return i;
  ((e.font = r), (e.letterSpacing = `0px`));
  let a = e.measureText(`Hg`),
    o = a.fontBoundingBoxAscent,
    s = a.fontBoundingBoxDescent,
    c = typeof o == `number` && typeof s == `number` ? (o - s) / 2 / 100 : 0.33;
  return (mr.size < 200 && mr.set(r, c), c);
}
var gr = (e) => `letterSpacing` in e,
  _r = new Map();
function vr(e, t, n, r, i) {
  let a = Math.max(10, Math.round((n.fontSize / 100) * i)),
    o = [
      n.font,
      n.keyFont,
      n.fontWeight,
      n.fontSize,
      n.maxWidth,
      n.uppercase,
      n.lineHeight,
      n.italic,
      n.keyItalic,
      n.tracking,
      n.roleMode,
      n.keyScale,
      n.normalScale,
      n.fillerScale,
      n.fillerTracking,
      n.fillerUpper,
      n.keyUpper,
      n.align === `justify`,
      n.fit,
      n.oneKey,
      n.keyLine,
      n.topFont,
      n.wordGap,
    ].join(`|`),
    s = [
      t.id,
      t.words.map((e) => e.text + `~` + (e.role ?? ``) + `~` + (e.sz ?? ``)).join(``),
      r,
      i,
      o,
    ].join(`|`),
    c = _r.get(s);
  if (c) return c;
  (_r.size > 400 && _r.clear(), (e.font = nr(n, a)), (e.letterSpacing = `0px`));
  let l =
      (e.measureText(` `).width || a * 0.3) *
      (/nastaliq/i.test(n.font) ? 2.2 : 1),
    u = qn(t.words.map((e) => e.text).join(` `)) === `rtl`,
    d = (n.maxWidth / 100) * r,
    jw = d,
    qw = t.words,
    qk = qw.reduce(
      (e, t, r) =>
        fr(t, n) === `key` && (e < 0 || t.text.length >= qw[e].text.length)
          ? r
          : e,
      -1,
    ),
    f = t.words.map((t, r) => {
      let i = fr(t, n);
      n.oneKey &&
        !t.role &&
        i !== `off` &&
        (i = r === qk ? `key` : i === `filler` ? `filler` : `normal`);
      let top = !!n.topFont && qk >= 0 && r < qk,
        o = pr(n, i) * (t.sz ?? 1),
        s = Math.max(8, Math.round(a * o)),
        c =
          n.uppercase ||
          (i === `filler` && n.roleMode !== `off` && n.fillerUpper) ||
          (i === `key` && n.keyUpper)
            ? t.text.toUpperCase()
            : t.text,
        l = ar(c);
      e.font = top
        ? nr({ ...n, font: n.topFont, fontWeight: 400 }, s, i)
        : nr(n, s, i);
      let u =
        i === `filler` && n.roleMode !== `off` ? n.fillerTracking : n.tracking;
      gr(e) && (e.letterSpacing = u ? `${(u * s).toFixed(2)}px` : `0px`);
      let p = e.measureText(c).width,
        m = n.fit && p > d ? d / p : 1;
      return {
        word: t,
        text: c,
        dir: l,
        role: i,
        px: s * m,
        sc: o,
        i: r,
        w: p * m,
        k: hr(e, n, i),
        top: top,
        mt:
          n.keyLine && l === `rtl`
            ? (() => {
                (e.save(), (e.textBaseline = `middle`));
                let t = e.measureText(c);
                return (e.restore(), t);
              })()
            : null,
      };
    });
  gr(e) && (e.letterSpacing = `0px`);
  let p = (e, t) => l * (0.55 + 0.45 * Math.min(e.sc, t.sc)) * (n.wordGap ?? 1),
    m = [],
    h = [],
    g = 0;
  for (let e of f) {
    let t = (h.length ? p(h[h.length - 1], e) : 0) + e.w;
    (h.length &&
      ((n.keyLine && (e.role === `key`) !== (h[h.length - 1].role === `key`)) ||
        g + t > d ||
        (n.align === `justify` && h.length >= 2)) &&
      (m.push(h), (h = []), (g = 0)),
      (g += (h.length ? p(h[h.length - 1], e) : 0) + e.w),
      h.push(e));
  }
  h.length && m.push(h);
  let _ = 0,
    v = m.map((e) => {
      let t = u ? `rtl` : `ltr`,
        r = [];
      for (let n of e) {
        let e =
            n.dir === `neutral` ? (r.length ? r[r.length - 1].dir : t) : n.dir,
          i = r[r.length - 1];
        i && i.dir === e ? i.items.push(n) : r.push({ dir: e, items: [n] });
      }
      let i = t === `rtl` ? [...r].reverse() : r,
        a = [];
      for (let e of i)
        a.push(...(e.dir === `rtl` ? [...e.items].reverse() : e.items));
      let o = e.reduce((e, t) => (t.px > e.px ? t : e), e[0]),
        s = o.px,
        c = 0,
        l = a.map((e, n) => {
          let r = {
            word: e.word,
            text: e.text,
            w: e.w,
            dir: e.dir === `neutral` ? t : e.dir,
            x: c,
            px: e.px,
            role: e.role,
            dy: o.k * s - e.k * e.px,
            i: e.i,
            top: e.top,
            mt: e.mt,
          };
          return ((c += e.w + (n < a.length - 1 ? p(e, a[n + 1]) : 0)), r);
        }),
        d = s * n.lineHeight,
        qa = 0,
        qd = 0;
      for (let e of l)
        e.mt &&
          ((qa = Math.max(qa, e.mt.actualBoundingBoxAscent - e.dy)),
          (qd = Math.max(qd, e.mt.actualBoundingBoxDescent + e.dy)));
      let qh = qa + qd ? Math.max(d, qa + qd + s * 0.3) : d;
      if (n.align === `justify`) {
        let e = jw - c;
        if (e > 0) {
          let t = l.length > 1 ? e / (l.length - 1) : 0,
            n = [...l].sort((e, t) => e.x - t.x);
          (n.forEach((e, n) => {
            e.x += t * n;
          }),
            (c += e));
        }
      }
      let f = { words: l, width: c, y: _ + (qa - qd) / 2, h: qh, maxPx: s };
      return ((_ += qh), f);
    }),
    y = {
      lines: v,
      blockW: Math.max(...v.map((e) => e.width), 1),
      blockH: _,
      fontPx: a,
      baseRtl: u,
    };
  return (_r.set(s, y), y);
}
function yr(e, t, n, r, i, a, o, s) {
  let c = {
    alpha: 1,
    scale: 1,
    sy: 1,
    dx: 0,
    dy: 0,
    rot: 0,
    blur: 0,
    glitch: 0,
  };
  if (e === `none`) return c;
  let l = t - n,
    u = Yn(l / Math.max(0.01, r)),
    d = Xn(u);
  switch (e) {
    case `fade`:
      c.alpha = d;
      break;
    case `pop`:
      ((c.scale = 0.5 + 0.5 * Zn(u)), (c.alpha = Yn(u * 3)));
      break;
    case `zoom`:
      ((c.scale = 1.6 - 0.6 * d), (c.alpha = Yn(u * 2.5)));
      break;
    case `scale`:
      ((c.scale = 0.4 + 0.6 * d), (c.alpha = Yn(u * 2.5)));
      break;
    case `slide-left`:
      ((c.dx = (1 - d) * i * 0.12), (c.alpha = Yn(u * 2.5)));
      break;
    case `slide-right`:
      ((c.dx = -(1 - d) * i * 0.12), (c.alpha = Yn(u * 2.5)));
      break;
    case `slide-up`:
      ((c.dy = (1 - d) * a * 0.05), (c.alpha = Yn(u * 2.5)));
      break;
    case `slide-down`:
      ((c.dy = -(1 - d) * a * 0.05), (c.alpha = Yn(u * 2.5)));
      break;
    case `bounce`:
      ((c.scale = 0.7 + 0.3 * Zn(u)),
        (c.dy = -Math.sin(u * Math.PI) * o * 0.3),
        (c.alpha = Yn(u * 4)));
      break;
    case `drop`:
      ((c.dy = -(1 - Qn(u)) * a * 0.09), (c.alpha = Yn(u * 5)));
      break;
    case `elastic`:
      ((c.scale = 0.3 + 0.7 * $n(u)), (c.alpha = Yn(u * 4)));
      break;
    case `rise`:
      ((c.dy = (1 - d) * o * 0.7), (c.alpha = d));
      break;
    case `flip`:
      ((c.sy = Math.max(0.02, d)), (c.alpha = Yn(u * 3)));
      break;
    case `spin`:
      ((c.rot = (1 - d) * -0.9),
        (c.scale = 0.5 + 0.5 * d),
        (c.alpha = Yn(u * 3)));
      break;
    case `blur`:
      ((c.blur = (1 - d) * 12),
        (c.alpha = Yn(u * 2.5)),
        (c.scale = 1.08 - 0.08 * d));
      break;
    case `shake`:
      (u < 1 && (c.dx = Math.sin(l * 80) * o * 0.07 * (1 - u)),
        (c.alpha = Yn(u * 6)));
      break;
    case `wiggle`:
      ((c.rot = Math.sin(l * 28) * 0.16 * (1 - u)),
        (c.scale = 0.8 + 0.2 * d),
        (c.alpha = Yn(u * 4)));
      break;
    case `glitch`:
      (u < 1 &&
        ((c.glitch = 1 - u),
        (c.dx = (er(Math.floor(l * 40)) - 0.5) * o * 0.25 * (1 - u))),
        (c.alpha = Yn(u * 5)));
      break;
    case `wave`:
      ((c.dy = Math.sin(t * 6 + s * 0.9) * o * 0.09),
        (c.alpha = Yn(l / 0.05 + 1)));
  }
  return c;
}
function br(e, t, n, r, i, a) {
  let o = Math.max(0, Math.min(a, r / 2, i / 2));
  (e.beginPath(),
    e.moveTo(t + o, n),
    e.arcTo(t + r, n, t + r, n + i, o),
    e.arcTo(t + r, n + i, t, n + i, o),
    e.arcTo(t, n + i, t, n, o),
    e.arcTo(t, n, t + r, n, o),
    e.closePath());
}
var xr = (e) => typeof e.filter == `string`;
function Sr(e, t, n, r, i) {
  let a = e.createLinearGradient(0, n - r * 0.55, 0, n + r * 0.55);
  return (
    i && t.length >= 2
      ? (a.addColorStop(0, sr(t[0], 0.6)),
        a.addColorStop(0.49, t[0]),
        a.addColorStop(0.51, t[t.length - 1]),
        a.addColorStop(1, sr(t[t.length - 1], -0.12)))
      : t.forEach((e, n) =>
          a.addColorStop(t.length === 1 ? 0 : n / (t.length - 1), e),
        ),
    a
  );
}
function Cr(e, t, n, r, i, a, o, s, c, l) {
  (e.save(),
    (e.font = l),
    (e.direction = i),
    (e.textAlign = i === `rtl` ? `right` : `left`),
    (e.textBaseline = `middle`),
    gr(e) &&
      (e.letterSpacing = c.tracking
        ? `${(c.tracking * s).toFixed(2)}px`
        : `0px`));
  let u = o.glassText,
    d = (o.strokeWidth / 100) * s,
    f = d > 0.3 || u;
  f && ((e.lineJoin = `round`), (e.miterLimit = 2));
  let p = u ? `rgba(255,255,255,0.58)` : a;
  if (c.glitch > 0.02) {
    let i = s * 0.06 * c.glitch + 1;
    ((e.fillStyle = `rgba(255,40,90,0.85)`),
      e.fillText(t, n - i, r),
      (e.fillStyle = `rgba(30,230,255,0.85)`),
      e.fillText(t, n + i, r));
  }
  let m = !0,
    h = () => {
      if (
        m &&
        ((m = !1), o.shadowBlur > 0 || o.shadowOffset > 0 || c.glowColor)
      ) {
        let t = o.glow || !!c.glowColor;
        ((e.shadowColor =
          c.glowColor ?? (t ? o.shadowColor : or(o.shadowColor, 0.85))),
          (e.shadowBlur = c.glowColor
            ? Math.max(s * 0.45, (o.shadowBlur / 100) * s)
            : (o.shadowBlur / 100) * s),
          (e.shadowOffsetX = 0),
          (e.shadowOffsetY = c.glowColor ? 0 : (o.shadowOffset / 100) * s));
      }
    },
    g = () => {
      ((e.shadowColor = `transparent`),
        (e.shadowBlur = 0),
        (e.shadowOffsetY = 0));
    },
    _ = (o.extrude / 100) * s;
  if (_ > 0.5) {
    let i = Math.max(2, Math.min(24, Math.round(_)));
    for (let a = i; a >= 1; a--) {
      let s = (_ * a) / i;
      (h(),
        d > 0.3 &&
          ((e.lineWidth = d),
          (e.strokeStyle = o.extrudeColor),
          e.strokeText(t, n + s * 0.5, r + s * 0.9)),
        (e.fillStyle = o.extrudeColor),
        e.fillText(t, n + s * 0.5, r + s * 0.9),
        g());
    }
  }
  (o.outline2Width > 0 &&
    (h(),
    (e.lineWidth = d + (o.outline2Width / 100) * s * 2),
    (e.strokeStyle = o.outline2Color),
    e.strokeText(t, n, r),
    g()),
    f &&
      (h(),
      (e.lineWidth = u ? Math.max(1.2, s * 0.014) : d),
      (e.strokeStyle = u ? `rgba(255,255,255,0.7)` : o.strokeColor),
      e.strokeText(t, n, r),
      g()),
    (o.glow || c.glowColor) &&
      m &&
      (h(), (e.fillStyle = p), e.fillText(t, n, r)),
    h(),
    (e.fillStyle = p),
    e.fillText(t, n, r),
    e.restore());
}
function wr(e, t, n, r, i, a, o) {
  (e.save(), br(e, t, n, r, i, a), e.clip());
  let s = e.canvas;
  if (xr(e) && s)
    try {
      let a = e.getTransform(),
        o = [t, t + r].map((e) => a.a * e + a.e),
        c = [n, n + i].map((e) => a.d * e + a.f),
        l = Math.max(0, Math.floor(Math.min(...o) - 24)),
        u = Math.max(0, Math.floor(Math.min(...c) - 24)),
        d = Math.min(s.width - l, Math.ceil(Math.abs(o[1] - o[0]) + 48)),
        f = Math.min(s.height - u, Math.ceil(Math.abs(c[1] - c[0]) + 48));
      d > 4 &&
        f > 4 &&
        (e.setTransform(1, 0, 0, 1, 0, 0),
        (e.filter = `blur(${Math.max(6, Math.round(i * 0.18 * Math.abs(a.d)))}px) saturate(1.5) brightness(1.08)`),
        e.drawImage(s, l, u, d, f, l, u, d, f),
        (e.filter = `none`),
        e.setTransform(a));
    } catch {}
  ((e.fillStyle = or(o.bgColor, o.bgOpacity)), e.fillRect(t, n, r, i));
  let c = e.createLinearGradient(0, n, 0, n + i);
  (c.addColorStop(0, `rgba(255,255,255,0.32)`),
    c.addColorStop(0.5, `rgba(255,255,255,0.04)`),
    c.addColorStop(1, `rgba(255,255,255,0.10)`),
    (e.fillStyle = c),
    e.fillRect(t, n, r, i),
    e.restore(),
    br(e, t + 0.5, n + 0.5, r - 1, i - 1, a),
    (e.lineWidth = Math.max(1, i * 0.022)),
    (e.strokeStyle = `rgba(255,255,255,0.45)`),
    e.stroke());
}
function Tr(e, t, n, r, i, a, o, s) {
  if (
    (e.save(),
    o.boxShadow > 0 &&
      ((e.shadowColor = `rgba(0,0,0,0.45)`),
      (e.shadowBlur = (o.boxShadow / 100) * s * 1.4),
      (e.shadowOffsetY = (o.boxShadow / 100) * s * 0.7)),
    o.boxGrad.length >= 2)
  ) {
    let a = e.createLinearGradient(t, n, t + r, n + i);
    (o.boxGrad.forEach((e, t) =>
      a.addColorStop(t / (o.boxGrad.length - 1), or(e, o.bgOpacity)),
    ),
      (e.fillStyle = a));
  } else e.fillStyle = or(o.bgColor, o.bgOpacity);
  (br(e, t, n, r, i, a),
    e.fill(),
    e.restore(),
    o.boxBorderWidth > 0 &&
      (br(e, t, n, r, i, a),
      (e.lineWidth = (o.boxBorderWidth / 100) * s),
      (e.strokeStyle = o.boxBorderColor),
      (e.lineJoin = `round`),
      e.stroke()));
}
function Er(e, t) {
  let n = 0,
    r = e.length - 1;
  for (; n <= r;) {
    let i = (n + r) >> 1,
      a = e[i];
    if (t < a.start) r = i - 1;
    else if (t > a.end) n = i + 1;
    else return i;
  }
  return -1;
}
function Dr(e, t, n, r, i, a) {
  let o = Er(i, r);
  if (o < 0) return;
  let TF = i[o].tf || null;
  TF && TF.w && (a = { ...a, maxWidth: TF.w });
  let s = i[o],
    c = s,
    l = a;
  if (a.reveal === `single`) {
    let e = 0;
    for (let t = 0; t < s.words.length; t++) r >= s.words[t].start && (e = t);
    let t = s.words[e];
    ((c = { id: s.id + `:` + t.id, start: t.start, end: t.end, words: [t] }),
      (l = { ...a, roleMode: `off` }));
  }
  let u = vr(e, c, l, t, n),
    { fontPx: d } = u;
  (e.save(), (e.font = nr(a, d)));
  let f = d * 0.5,
    p = d * 0.28,
    m = a.align,
    h = TF && TF.y != null ? TF.y / 100 : a.position;
  a.vary === `side`
    ? (m = [`left`, `center`, `right`][o % 3])
    : a.vary === `drift` &&
      (h = Yn(h + [0, -0.14, 0.04, -0.07][o % 4], 0.08, 0.92));
  let g = (TF && TF.y != null && a.vary === `none` ? h : Yn(h, 0.05, 0.95)) * n - u.blockH / 2,
    dxo = (((TF && TF.x != null ? TF.x : (a.posX ?? 50)) - 50) / 100) * t,
    tfs = (TF && TF.s) || 1,
    _ = t * 0.07,
    v = (a.lineShift / 100) * t,
    y = u.lines.map((e, n) =>
      a.blockLeft
        ? t / 2 - Math.max(...u.lines.map((z) => z.width)) / 2 + (n % 2 ? v : 0)
        : m === `left`
        ? _ + (n % 2 ? v : 0)
        : m === `right`
          ? t - _ - e.width - (n % 2 ? v : 0)
          : t / 2 - e.width / 2 + (v ? (n % 2 ? v / 2 : -v / 2) : 0),
    ),
    b = Math.min(...y),
    x = Math.max(...y.map((e, t) => e + u.lines[t].width)),
    S = (b + x) / 2,
    ee = g + u.blockH / 2,
    C = yr(
      a.animationTarget === `line` ? a.animation : `none`,
      r,
      c.start,
      a.animationDuration,
      t,
      n,
      d,
      0,
    );
  if (
    (e.translate(S + C.dx + dxo, ee + C.dy),
    e.rotate(((a.tilt + ((TF && TF.r) || 0)) * Math.PI) / 180 + C.rot),
    e.scale(C.scale * tfs, C.scale * C.sy * tfs),
    e.translate(-S, -ee),
    (e.globalAlpha = C.alpha),
    C.blur > 0.5 && xr(e) && (e.filter = `blur(${C.blur.toFixed(1)}px)`),
    a.boxMode === `box` && a.bgOpacity > 0)
  ) {
    let t = u.lines[u.lines.length - 1].h;
    Tr(
      e,
      b - f,
      g - p,
      x - b + f * 2,
      u.blockH + p * 2 - (t - d) * 0.3,
      (a.boxRadius / 100) * d,
      a,
      d,
    );
  } else
    (a.boxMode === `bubble` || a.boxMode === `glass`) &&
      a.bgOpacity > 0 &&
      u.lines.forEach((t, n) => {
        let r = g + t.y + t.h / 2,
          i = (a.boxRadius / 100) * t.maxPx,
          o = y[n] - f,
          s = r - t.h / 2 + p * 0.3,
          c = t.width + f * 2,
          l = t.h - p * 0.6;
        a.boxMode === `glass`
          ? wr(e, o, s, c, l, i, a)
          : (e.save(),
            a.shadowBlur > 0 &&
              !a.glow &&
              ((e.shadowColor = or(a.shadowColor, 0.35)),
              (e.shadowBlur = (a.shadowBlur / 100) * t.maxPx),
              (e.shadowOffsetY = (a.shadowOffset / 100) * t.maxPx * 0.6)),
            Tr(e, o, s, c, l, i, { ...a, boxShadow: 0 }, t.maxPx),
            e.restore());
      });
  if (a.ring) {
    let p = Yn((r - c.start) / 0.7),
      rx = ((x - b) / 2) * 1.22 + d * 0.5,
      ry = u.blockH / 2 + d * 0.85,
      lw = d * 0.5;
    let q = (k, sh, col, wd) => {
      e.beginPath();
      for (let i = 0; i <= 90; i++) {
        let z = (i / 90) * p,
          an = -2.3 + z * Math.PI * 2.28,
          gr = k + z * 0.07,
          px = S + Math.cos(an) * rx * gr,
          py = ee + Math.sin(an) * ry * gr + sh;
        i ? e.lineTo(px, py) : e.moveTo(px, py);
      }
      ((e.lineCap = `round`),
        (e.lineJoin = `round`),
        (e.lineWidth = wd),
        (e.strokeStyle = col),
        e.stroke());
    };
    p > 0 &&
      (e.save(),
      q(0.97, 0, a.ring, lw),
      q(0.94, -lw * 0.18, `rgba(255,255,255,0.55)`, Math.max(1, lw * 0.07)),
      e.restore());
  }
  a.keyBox &&
    u.lines.forEach((t, n) => {
      let k = t.words.filter((e) => e.role === `key`);
      if (!k.length || (a.reveal === `build` && r < k[0].word.start)) return;
      let h = t.maxPx * 1.18,
        mid = g + t.y + t.h / 2,
        px = y[n] - t.maxPx * 0.22,
        wd = t.width + t.maxPx * 0.44,
        top = mid - h / 2,
        bw = Math.max(2, t.maxPx * 0.045),
        rad = t.maxPx * 0.11;
      (e.save(),
        k[0].dir === `rtl` &&
          ((e.font = nr(a, k[0].px, `key`)),
          (e.textBaseline = `middle`),
          (() => {
            let n = k.map((t) => e.measureText(t.text)),
              r = Math.max(...n.map((e) => e.actualBoundingBoxAscent)),
              i = Math.max(...n.map((e) => e.actualBoundingBoxDescent));
            ((top = mid - r - rad * 0.6), (h = r + i + rad * 1.2));
          })()),
        (e.fillStyle = a.keyBox),
        e.fillRect(px, top, wd, h),
        a.keyHandle &&
          ((e.fillStyle = a.keyHandle),
          e.fillRect(px - bw, top - rad, bw, h + rad * 2),
          e.fillRect(px + wd, top - rad, bw, h + rad * 2),
          e.beginPath(),
          e.arc(px - bw / 2, top + h + rad, rad, 0, Math.PI * 2),
          e.arc(px + wd + bw / 2, top - rad, rad, 0, Math.PI * 2),
          e.fill()),
        e.restore());
    });
  let w = xr(e);
  return (u.lines.forEach((i, o) => {
    let s = g + i.y + i.h / 2,
      c = y[o];
    for (let o of i.words) {
      let i = o.word,
        l = r >= i.start,
        u = 1;
      if (a.reveal === `build` || a.typewriter) {
        if (!l) continue;
      } else
        a.reveal === `ghost` &&
          (u = l
            ? a.ghostAlpha + (1 - a.ghostAlpha) * Yn((r - i.start) / 0.12)
            : a.ghostAlpha);
      let d = l && r < i.end,
        f = o.px,
        p = yr(
          a.animationTarget === `word` ? a.animation : `none`,
          r,
          i.start,
          a.animationDuration,
          t,
          n,
          f,
          o.i,
        ),
        m = a.activeMode === `scale` && d ? 1.14 : 1,
        h = a.roleMode !== `off` && o.role === `filler`,
        g = a.activeMode,
        _ = s + o.dy,
        v,
        y,
        b =
          g === `sweep`
            ? r >= i.end
              ? 1
              : d
                ? Yn((r - i.start) / Math.max(0.05, i.end - i.start))
                : 0
            : 0;
      ((v = i.color
        ? i.color
        : (d && (g === `colour` || g === `scale` || g === `glow`)) ||
            (g === `sweep` && b >= 1)
          ? a.highlightColor
          : o.role === `key` && a.roleMode !== `off` && a.keyColor
            ? a.keyColor
            : a.gradColors.length >= 2
              ? Sr(e, a.gradColors, _, f, a.glossy)
              : a.textColor),
        d && g === `glow` && (y = a.highlightColor));
      let x = o.text;
      if (a.typewriter && d) {
        let e = Yn((r - i.start) / Math.max(0.05, (i.end - i.start) * 0.8));
        o.dir === `ltr` &&
          (x = Array.from(o.text)
            .slice(0, Math.max(1, Math.ceil(e * Array.from(o.text).length)))
            .join(``));
      }
      let S = c + o.x,
        ee = S + o.w / 2;
      (e.save(),
        e.translate(ee + p.dx, _ + p.dy),
        e.rotate(p.rot),
        e.scale(p.scale * m, p.scale * m * p.sy),
        e.translate(-ee, -_),
        (e.globalAlpha *= p.alpha * u * (h ? a.fillerOpacity : 1)),
        p.blur > 0.5 && w && (e.filter = `blur(${p.blur.toFixed(1)}px)`),
        d &&
          g === `box` &&
          ((e.fillStyle = a.highlightColor),
          br(
            e,
            S - f * 0.18,
            _ - f * 0.62,
            o.w + f * 0.36,
            f * 1.24,
            (a.boxRadius / 100) * f * 0.8,
          ),
          e.fill(),
          i.color || (v = a.highlightTextColor)));
      let C = h ? a.fillerTracking : a.tracking,
        te = o.dir === `rtl` ? S + o.w : S,
        T = o.top
          ? nr({ ...a, font: a.topFont, fontWeight: 400 }, f, o.role)
          : nr(a, f, o.role);
      if (o.role === `key` && a.keyGrad.length >= 2 && !(d && g === `colour`)) {
        let t = e.createLinearGradient(S, 0, S + o.w, 0);
        (a.keyGrad.forEach((e, n) =>
          t.addColorStop(n / (a.keyGrad.length - 1), e),
        ),
          (v = t));
      }
      if (
        (Cr(
          e,
          x,
          te,
          _,
          o.dir,
          v,
          a.keyBox && o.role === `key`
            ? {
                ...a,
                shadowColor: `transparent`,
                shadowBlur: 0,
                shadowOffset: 0,
              }
            : a,
          f,
          { glitch: p.glitch, glowColor: y, tracking: C },
          T,
        ),
        g === `sweep` && b > 0 && b < 1)
      ) {
        (e.save(), e.beginPath());
        let t = o.w * b;
        (o.dir === `rtl`
          ? e.rect(S + o.w - t, _ - f, t, f * 2)
          : e.rect(S, _ - f, t, f * 2),
          e.clip(),
          Cr(
            e,
            x,
            te,
            _,
            o.dir,
            a.highlightColor,
            {
              ...a,
              shadowBlur: 0,
              shadowOffset: 0,
              extrude: 0,
              outline2Width: 0,
            },
            f,
            { glitch: 0, tracking: C },
            T,
          ),
          e.restore());
      }
      if (d && g === `underline`) {
        let t = Xn(Yn((r - i.start) / Math.max(0.05, (i.end - i.start) * 0.6))),
          n = (o.w + f * 0.1) * t,
          s = Math.max(2, f * 0.11);
        ((e.fillStyle = a.highlightColor),
          br(e, o.dir === `rtl` ? S + o.w - n : S, _ + f * 0.5, n, s, s / 2),
          e.fill());
      }
      e.restore();
    }
  }),
    e.restore(),
    { id: s.id, cx: S + dxo, cy: ee, w: x - b, h: u.blockH, s: tfs, rot: a.tilt + ((TF && TF.r) || 0) });
}
function Or() {
  (_r.clear(), mr.clear());
}
typeof document < `u` &&
  (Jn = document.fonts) != null &&
  Jn.addEventListener &&
  document.fonts.addEventListener(`loadingdone`, () => Or());
var kr = `modulepreload`,
  Ar = function (e) {
    return `/` + e;
  },
  jr = {},
  Mr = {},
  Nr = function (e) {
    return e.pathname.endsWith(`.css`);
  },
  Pr = function (e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
      e[t] = void 0;
      return;
    }
    let i = r.then(
      () => {
        e[t] = void 0;
      },
      (n) => {
        throw (delete e[t], n);
      },
    );
    return ((e[t] = i), i);
  },
  Fr = function (e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
      let e,
        i = document.querySelector(`meta[property=csp-nonce]`),
        a =
          (i == null ? void 0 : i.nonce) ||
          (i == null ? void 0 : i.getAttribute(`nonce`));
      function o(e) {
        return Promise.all(
          e.map((e) =>
            Promise.resolve(e).then(
              (e) => ({ status: `fulfilled`, value: e }),
              (e) => ({ status: `rejected`, reason: e }),
            ),
          ),
        );
      }
      function s(e) {
        return import.meta.resolve
          ? new URL(import.meta.resolve(e))
          : new URL(e, import.meta.url);
      }
      r = o(
        t
          .map((t) => {
            t = Ar(t, n);
            let r = s(t),
              i = Nr(r);
            return Pr(jr, r.href, () => {
              if (e === void 0) {
                e = { all: new Set(), styles: new Set() };
                let t = document.getElementsByTagName(`link`);
                for (let n = t.length - 1; n >= 0; n--) {
                  let r = t[n];
                  (e.all.add(r.href),
                    r.rel === `stylesheet` && e.styles.add(r.href));
                }
              }
              let t = i ? e.styles : e.all,
                n = i ? Mr[r.href] : void 0;
              if (!n && t.has(r.href)) return;
              let o = document.createElement(`link`);
              if (
                ((o.rel = i ? `stylesheet` : kr),
                i || (o.as = `script`),
                (o.crossOrigin = ``),
                (o.href = r.href),
                a && o.setAttribute(`nonce`, a),
                n && delete Mr[r.href],
                n != null && n.isConnected
                  ? n.replaceWith(o)
                  : document.head.appendChild(o),
                i)
              )
                return new Promise((e, t) => {
                  let n = (i) => {
                    (o.removeEventListener(`load`, n),
                      o.removeEventListener(`error`, n),
                      i.type === `error`
                        ? ((Mr[r.href] = o),
                          t(Error(`Unable to preload CSS for ${r}`)))
                        : e(i));
                  };
                  (o.addEventListener(`load`, n),
                    o.addEventListener(`error`, n));
                });
            });
          })
          .filter((e) => e !== void 0),
      );
    }
    function i(e) {
      let t = new Event(`vite:preloadError`, { cancelable: !0 });
      if (((t.payload = e), window.dispatchEvent(t), !t.defaultPrevented))
        throw e;
    }
    return r.then((t) => {
      for (let e of t || []) e.status === `rejected` && i(e.reason);
      return e().catch(i);
    });
  },
  Ir = 16e3;
async function Lr(e) {
  let t = Math.ceil(e.duration * Ir),
    n = new OfflineAudioContext(1, t, Ir),
    r = n.createBufferSource();
  return (
    (r.buffer = e),
    r.connect(n.destination),
    r.start(),
    (await n.startRendering()).getChannelData(0).slice()
  );
}
async function Rr(e) {
  let t = await e.arrayBuffer(),
    n = new (window.AudioContext || window.webkitAudioContext)();
  try {
    return await Lr(await n.decodeAudioData(t));
  } finally {
    n.close().catch(() => {});
  }
}
var zr = null;
async function Br(e) {
  return (
    zr ||
      (zr = (async () => {
        let { FFmpeg: t } = await Fr(async () => {
            let { FFmpeg: e } = await import(`./esm-QDfix2.js`);
            return { FFmpeg: e };
          }, []),
          n = `/ffmpeg/`;
        e(2, `Downloading audio engine`);
        let r = await (await fetch(n + `ffmpeg-core.js`)).blob(),
          i = [];
        for (let t = 0; t < 3; t++) {
          let r = await fetch(`${n}core.wasm.part${t}`);
          if (!r.ok) throw Error(`Could not download the audio engine.`);
          (i.push(await r.blob()),
            e(2 + (t + 1) * 6, `Downloading audio engine`));
        }
        let a = URL.createObjectURL(new Blob([r], { type: `text/javascript` })),
          o = URL.createObjectURL(new Blob(i, { type: `application/wasm` })),
          s = new t();
        return (await s.load({ coreURL: a, wasmURL: o }), s);
      })().catch((e) => {
        throw ((zr = null), e);
      })),
    zr
  );
}
async function Vr(e, t) {
  let n = await Br(t),
    { fetchFile: r } = await Fr(async () => {
      let { fetchFile: e } = await import(`./esm-DkkrqZZP.js`);
      return { fetchFile: e };
    }, []),
    i = `input.${(e.name.split(`.`).pop() || `bin`).toLowerCase().replace(/[^a-z0-9]/g, ``)}`,
    a = ({ progress: e }) =>
      t(15 + Math.min(1, Math.max(0, e)) * 80, `Extracting audio`);
  n.on(`progress`, a);
  try {
    if (
      (await n.writeFile(i, await r(e)),
      (await n.exec([
        `-i`,
        i,
        `-vn`,
        `-ac`,
        `1`,
        `-ar`,
        `16000`,
        `-f`,
        `f32le`,
        `out.raw`,
      ])) !== 0)
    )
      throw Error(`ffmpeg could not read an audio track from this file.`);
    let t = await n.readFile(`out.raw`);
    if (
      (await n.deleteFile(i).catch(() => {}),
      await n.deleteFile(`out.raw`).catch(() => {}),
      t.byteLength < 4)
    )
      throw Error(`No audio track found in this file.`);
    let a = new Uint8Array(t).buffer;
    return new Float32Array(a);
  } finally {
    n.off(`progress`, a);
  }
}
async function Hr(e, t) {
  t(1, `Reading file`);
  try {
    let n = await Rr(e);
    if (n.length > 16e3)
      return (
        t(100, `Audio ready`),
        { samples: n, duration: n.length / Ir, method: `webaudio` }
      );
  } catch {}
  try {
    let n = await Vr(e, t);
    return (
      t(100, `Audio ready`),
      { samples: n, duration: n.length / Ir, method: `ffmpeg` }
    );
  } catch (e) {
    let t = String((e == null ? void 0 : e.message) || e);
    throw /memory|alloc|abort/i.test(t)
      ? Error(
          `The browser ran out of memory reading this file. Try a shorter clip or extract the audio first.`,
        )
      : Error(t || `Could not extract audio from this file.`);
  }
}
function Ur(e, t) {
  let n = t === `1080p` ? 1920 : 1280,
    r = t === `1080p` ? 1080 : 720;
  return e === `9:16`
    ? { w: r, h: n }
    : e === `16:9`
      ? { w: n, h: r }
      : { w: r, h: r };
}
var Wr = () =>
    typeof VideoEncoder < `u` &&
    typeof AudioEncoder < `u` &&
    typeof VideoFrame < `u`,
  Gr = () => new DOMException(`Export cancelled`, `AbortError`);
function Kr(e, t, n) {
  let r = e.createLinearGradient(0, 0, t, n);
  (r.addColorStop(0, `#14142b`),
    r.addColorStop(1, `#2a1740`),
    (e.fillStyle = r),
    e.fillRect(0, 0, t, n));
}
function qr(e, t, n, r, i) {
  let a = t.videoWidth,
    o = t.videoHeight;
  if (!a || !o) return;
  let s = i === `cover` ? Math.max(n / a, r / o) : Math.min(n / a, r / o),
    c = a * s,
    l = o * s;
  e.drawImage(t, (n - c) / 2, (r - l) / 2, c, l);
}
function Jr(e) {
  return new Promise((t, n) => {
    let r = document.createElement(`video`);
    ((r.muted = !0),
      (r.playsInline = !0),
      (r.preload = `auto`),
      (r.src = URL.createObjectURL(e)),
      (r.onloadeddata = () => t(r)),
      (r.onerror = () => n(Error(`The browser cannot play this video file.`))));
  });
}
async function Yr(e, t) {
  let n = new (window.AudioContext || window.webkitAudioContext)({
    sampleRate: 48e3,
  });
  try {
    if (e) return await n.decodeAudioData(await e.arrayBuffer());
  } catch {}
  try {
    if (t) {
      let e = n.createBuffer(1, t.length, 16e3);
      e.copyToChannel(new Float32Array(t), 0);
      let r = new OfflineAudioContext(
          1,
          Math.ceil((t.length / 16e3) * 48e3),
          48e3,
        ),
        i = r.createBufferSource();
      return (
        (i.buffer = e),
        i.connect(r.destination),
        i.start(),
        await r.startRendering()
      );
    }
  } catch {
  } finally {
    n.close().catch(() => {});
  }
  return null;
}
async function Xr(e, t, n) {
  n.onProgress(93, `Preparing audio engine`);
  let r = await Br((e, t) => n.onProgress(93 + e * 0.02, t)),
    i = Math.min(t.length, Math.ceil(n.duration * 48e3)),
    a = n.duration > 300 || t.numberOfChannels === 1,
    o = a ? 1 : 2,
    s = t.getChannelData(0),
    c = t.numberOfChannels > 1 ? t.getChannelData(1) : s,
    l = new Float32Array(i * o);
  if (a) for (let e = 0; e < i; e++) l[e] = (s[e] + c[e]) / 2;
  else for (let e = 0; e < i; e++) ((l[e * 2] = s[e]), (l[e * 2 + 1] = c[e]));
  if (
    (n.onProgress(96, `Encoding audio`),
    await r.writeFile(`v.mp4`, e),
    await r.writeFile(`a.raw`, new Uint8Array(l.buffer)),
    (await r.exec([
      `-i`,
      `v.mp4`,
      `-f`,
      `f32le`,
      `-ar`,
      `48000`,
      `-ac`,
      String(o),
      `-i`,
      `a.raw`,
      `-map`,
      `0:v:0`,
      `-map`,
      `1:a:0`,
      `-c:v`,
      `copy`,
      `-c:a`,
      `aac`,
      `-b:a`,
      `128k`,
      `-shortest`,
      `-movflags`,
      `+faststart`,
      `out.mp4`,
    ])) !== 0)
  )
    throw Error(`ffmpeg could not add the audio track`);
  let u = await r.readFile(`out.mp4`),
    d = new Uint8Array(u);
  for (let e of [`v.mp4`, `a.raw`, `out.mp4`])
    await r.deleteFile(e).catch(() => {});
  return d;
}
async function Zr(e) {
  let { w: t, h: n } = Ur(e.aspect, e.resolution),
    r = document.createElement(`canvas`);
  ((r.width = t), (r.height = n));
  let i = r.getContext(`2d`, { alpha: !1 }),
    a = [`avc1.640034`, `avc1.4d0034`, `avc1.42003e`, `avc1.42001f`],
    o = ``,
    s = e.resolution === `1080p` ? 8e6 : 45e5;
  for (let e of a)
    if (
      (
        await VideoEncoder.isConfigSupported({
          codec: e,
          width: t,
          height: n,
          bitrate: s,
          framerate: 30,
        })
      ).supported
    ) {
      o = e;
      break;
    }
  if (!o) throw Error(`UNSUPPORTED_CODEC`);
  let c = await Yr(e.file, e.fallbackAudio),
    l = c
      ? (
          await AudioEncoder.isConfigSupported({
            codec: `mp4a.40.2`,
            sampleRate: 48e3,
            numberOfChannels: 2,
            bitrate: 128e3,
          })
        ).supported
      : !1,
    u = new Un({
      target: new Ot(),
      video: { codec: `avc`, width: t, height: n, frameRate: 30 },
      audio:
        c && l
          ? { codec: `aac`, sampleRate: 48e3, numberOfChannels: 2 }
          : void 0,
      fastStart: `in-memory`,
    }),
    d = null,
    f = new VideoEncoder({
      output: (e, t) => u.addVideoChunk(e, t),
      error: (e) => {
        d = Error(e.message);
      },
    });
  f.configure({ codec: o, width: t, height: n, bitrate: s, framerate: 30 });
  let p = e.isVideo && e.file ? await Jr(e.file) : null,
    m = Math.max(1, Math.round(e.duration * 30)),
    h = -10,
    g = (e, t, n) => {
      let i = new VideoFrame(r, { timestamp: t, duration: n }),
        a = e - h >= 2;
      (a && (h = e), f.encode(i, { keyFrame: a }), i.close());
    };
  try {
    if (p) {
      p.playbackRate = 1;
      let r = -1,
        a = !1,
        o = !1;
      await new Promise((s, c) => {
        let l = async (s, u) => {
          try {
            if (e.signal.aborted) return c(Gr());
            if (d) return c(d);
            let s = u.mediaTime,
              m = Math.round(s * 1e6);
            if (
              (m > r &&
                ((i.fillStyle = `#000`),
                i.fillRect(0, 0, t, n),
                qr(i, p, t, n, e.fit),
                Dr(i, t, n, s, e.captions, e.style),
                g(s, m, 33333),
                (r = m),
                e.onProgress(
                  Math.min(92, (s / e.duration) * 92),
                  `Rendering frames`,
                )),
              f.encodeQueueSize > 10 && !o)
            ) {
              for (o = !0, p.pause(); f.encodeQueueSize > 3;)
                await new Promise((e) => setTimeout(e, 8));
              ((o = !1), a || (await p.play()));
            }
            a || p.requestVideoFrameCallback(l);
          } catch (e) {
            c(e);
          }
        };
        ((p.onended = () => {
          ((a = !0), s());
        }),
          (p.onerror = () =>
            c(Error(`The video stopped playing during export.`))));
        let u = -1,
          m = 0,
          h = setInterval(() => {
            e.signal.aborted
              ? (clearInterval(h), c(Gr()))
              : a
                ? clearInterval(h)
                : (!o && r === u ? m++ : (m = 0),
                  (u = r),
                  m >= 20
                    ? (clearInterval(h),
                      c(
                        Error(
                          `Rendering stalled. Keep this browser tab in front while the video renders, then try again.`,
                        ),
                      ))
                    : p.paused && !o && !a && p.play().catch(() => {}));
          }, 500);
        ((p.currentTime = 0),
          p.requestVideoFrameCallback(l),
          p.play().catch(c));
      });
    } else
      for (let r = 0; r < m; r++) {
        if (e.signal.aborted) throw Gr();
        if (d) throw d;
        let a = r / 30;
        for (
          Kr(i, t, n),
            Dr(i, t, n, a, e.captions, e.style),
            g(a, Math.round((r * 1e6) / 30), 33333);
          f.encodeQueueSize > 12;
        )
          await new Promise((e) => setTimeout(e, 4));
        r % 5 == 0 && e.onProgress((r / m) * 92, `Rendering frames`);
      }
    await f.flush();
    let r;
    if (c && l) {
      e.onProgress(94, `Encoding audio`);
      let t = new AudioEncoder({
        output: (e, t) => u.addAudioChunk(e, t),
        error: (e) => {
          d = Error(e.message);
        },
      });
      t.configure({
        codec: `mp4a.40.2`,
        sampleRate: 48e3,
        numberOfChannels: 2,
        bitrate: 128e3,
      });
      let n = Math.min(c.length, Math.ceil(e.duration * 48e3)),
        r = c.getChannelData(0),
        i = c.numberOfChannels > 1 ? c.getChannelData(1) : r,
        a = 48e3;
      for (let o = 0; o < n; o += a) {
        if (e.signal.aborted) throw Gr();
        let s = Math.min(a, n - o),
          c = new Float32Array(s * 2);
        (c.set(r.subarray(o, o + s), 0), c.set(i.subarray(o, o + s), s));
        let l = new AudioData({
          format: `f32-planar`,
          sampleRate: 48e3,
          numberOfFrames: s,
          numberOfChannels: 2,
          timestamp: Math.round((o / 48e3) * 1e6),
          data: c,
        });
        (t.encode(l), l.close());
      }
      (await t.flush(), t.close());
    }
    if (d) throw d;
    u.finalize();
    let a = new Uint8Array(u.target.buffer);
    if (c && !l)
      try {
        a = await Xr(a, c, e);
      } catch (e) {
        if ((e == null ? void 0 : e.name) === `AbortError`) throw e;
        (console.warn(`AAC fallback failed`, e),
          (r = `Video was rendered without sound because this browser could not encode the audio. Subtitles are unaffected.`));
      }
    else
      c ||
        (r = `This file has no audio the browser could decode, so the video was rendered without sound.`);
    return (
      e.onProgress(100, `Done`),
      {
        blob: new Blob([a], { type: `video/mp4` }),
        ext: `mp4`,
        method: `webcodecs`,
        warning: r,
      }
    );
  } finally {
    try {
      f.close();
    } catch {}
    p && URL.revokeObjectURL(p.src);
  }
}
async function Qr(e) {
  let { w: t, h: n } = Ur(e.aspect, e.resolution),
    r = document.createElement(`canvas`);
  ((r.width = t), (r.height = n));
  let i = r.getContext(`2d`, { alpha: !1 }),
    a = r.captureStream(30),
    o;
  (e.isVideo && e.file
    ? (o = await Jr(e.file))
    : ((o = new Audio(URL.createObjectURL(e.file))),
      await new Promise((e, t) => {
        ((o.onloadeddata = () => e()),
          (o.onerror = () => t(Error(`Cannot play this audio file.`))));
      })),
    (o.muted = !1));
  let s = new (window.AudioContext || window.webkitAudioContext)(),
    c = s.createMediaStreamDestination();
  (s.createMediaElementSource(o).connect(c),
    c.stream.getAudioTracks().forEach((e) => a.addTrack(e)));
  let l =
      [
        `video/mp4;codecs=avc1.640034,mp4a.40.2`,
        `video/mp4`,
        `video/webm;codecs=vp9,opus`,
        `video/webm;codecs=vp8,opus`,
        `video/webm`,
      ].find((e) => MediaRecorder.isTypeSupported(e)) || ``,
    u = new MediaRecorder(a, {
      mimeType: l || void 0,
      videoBitsPerSecond: e.resolution === `1080p` ? 8e6 : 45e5,
    }),
    d = [];
  u.ondataavailable = (e) => e.data.size && d.push(e.data);
  let f = new Promise((e) => (u.onstop = () => e())),
    p = 0,
    m = () => {
      let r = o.currentTime;
      (o instanceof HTMLVideoElement
        ? ((i.fillStyle = `#000`),
          i.fillRect(0, 0, t, n),
          qr(i, o, t, n, e.fit))
        : Kr(i, t, n),
        Dr(i, t, n, r, e.captions, e.style),
        e.onProgress(
          Math.min(99, (r / e.duration) * 100),
          `Recording in real time`,
        ),
        (p = requestAnimationFrame(m)));
    };
  try {
    (await s.resume(),
      u.start(500),
      (o.currentTime = 0),
      await o.play(),
      m(),
      await new Promise((t, n) => {
        o.onended = () => t();
        let r = setInterval(() => {
          e.signal.aborted && (clearInterval(r), n(Gr()));
        }, 200);
        o.addEventListener(`ended`, () => clearInterval(r));
      }),
      u.stop(),
      await f,
      e.onProgress(100, `Done`));
    let t = u.mimeType || `video/webm`;
    return {
      blob: new Blob(d, { type: t }),
      ext: t.includes(`mp4`) ? `mp4` : `webm`,
      method: `mediarecorder`,
    };
  } finally {
    cancelAnimationFrame(p);
    try {
      u.state !== `inactive` && u.stop();
    } catch {}
    (o.pause(), s.close().catch(() => {}), URL.revokeObjectURL(o.src));
  }
}
async function $r(e) {
  if ((Or(), await m(e.style), Wr()))
    try {
      return await Zr(e);
    } catch (e) {
      if ((e == null ? void 0 : e.name) === `AbortError`) throw e;
      String(e == null ? void 0 : e.message) !== `UNSUPPORTED_CODEC` &&
        console.warn(`WebCodecs export failed, falling back:`, e);
    }
  if (typeof MediaRecorder > `u`)
    throw Error(
      `This browser cannot record video. Please use a recent Chrome, Edge or Safari.`,
    );
  return (e.onProgress(0, `Fallback: real-time recording`), Qr(e));
}
function ei(e, t, n = `text/plain;charset=utf-8`) {
  let r = typeof e == `string` ? new Blob([e], { type: n }) : e,
    i = URL.createObjectURL(r),
    a = document.createElement(`a`);
  ((a.href = i),
    (a.download = t),
    document.body.appendChild(a),
    a.click(),
    a.remove(),
    setTimeout(() => URL.revokeObjectURL(i), 5e3));
}
var ti = [
    [
      `Private by design`,
      `Your video file never leaves your device. Only its audio is sent over an encrypted connection to be transcribed, and we do not store it. Editing and rendering happen inside this browser tab.`,
    ],
    [
      `10 languages`,
      `Urdu, Hindi, English, Hinglish, Punjabi, Bengali, Tamil, Arabic, Pashto and Sindhi, picked by you for better accuracy.`,
    ],
    [
      `Word-level editor`,
      `Fix any word, split and merge lines, drag regions on a timeline, nudge timing by 10 ms, undo and redo.`,
    ],
    [
      `Real RTL support`,
      `Nastaliq, Naskh and mixed Urdu plus English lines are shaped and ordered correctly, in the editor and in the exported video.`,
    ],
    [
      `120+ original styles`,
      `Clean, viral, kinetic, glossy gradient, neon, cinematic, glass and desi looks in three galleries, with full colour control.`,
    ],
    [
      `Export anything`,
      `SRT, VTT, TXT, a project file, or an MP4 with captions burned in at 9:16, 1:1 or 16:9, 720p or 1080p.`,
    ],
  ],
  ni = [
    [`Upload`, `Drop in an mp4, mov, webm, mkv, mp3 or wav file.`],
    [
      `Transcribe`,
      `Pick the spoken language. A cloud speech AI writes the words and shows live progress.`,
    ],
    [
      `Edit and style`,
      `Correct words, tidy line breaks, choose a template and animation.`,
    ],
    [`Export`, `Download subtitles or render a captioned video.`],
  ],
  ri = [
    [
      `Is it really free?`,
      `Yes. Captions are free. You just continue with Google once to create your account, and there is nothing to pay.`,
    ],
    [
      `Do you see my videos?`,
      `No. Your video file stays on your device. Only the audio track is sent over an encrypted connection for transcription, and we do not store it. Your captions and style are saved to your account so they follow you to other devices.`,
    ],
    [
      `Why is it slow on my phone or old laptop?`,
      `Transcription runs in the cloud, so it does not depend on your device. Editing and video export do run on your device, so a phone or an older laptop can take longer to render. The optional on-device model (Fast 73 MB, Lite 39 MB) is a backup that works offline.`,
    ],
    [
      `How accurate is Urdu and Hindi?`,
      `The default Studio AI engine is a large cloud speech model and is much more accurate with Urdu and Hindi spelling than small browser models. Fast, noisy or heavily mixed speech can still need a fix, which is why the word-level editor is a core part of the app. The Audio Studio can remove noise and echo first for better results.`,
    ],
    [
      `What about Hinglish?`,
      `Speech engines cannot write Roman Hindi directly. We transcribe as Hindi and convert the script to Roman letters on your device. Spellings are chat-style and may need small fixes.`,
    ],
    [
      `How long can my video be?`,
      `Under about 10 minutes and 500 MB works best. Longer files are sent in parts, but reading them can run out of memory on some devices.`,
    ],
    [
      `Which browsers work?`,
      `Chrome and Edge give the best experience (fast MP4 export). Safari and Firefox work too, with a real-time recording fallback for video export.`,
    ],
  ];
function ii({ ok: e, label: t, hint: n }) {
  return (0, _.jsxs)(`li`, {
    className: `flex items-start gap-2 text-sm`,
    children: [
      (0, _.jsx)(`span`, {
        className: e ? `text-ok` : `text-accent`,
        "aria-hidden": !0,
        children: e ? `●` : `○`,
      }),
      (0, _.jsxs)(`span`, {
        children: [
          (0, _.jsx)(`strong`, { children: t }),
          ` `,
          (0, _.jsx)(`span`, { className: `text-mute`, children: n }),
        ],
      }),
    ],
  });
}
function QdAbout() {
  let [i, a] = (0, l.useState)(0),
    [h, p] = (0, l.useState)(!1),
    x = (0, l.useRef)(0),
    g = (e) => a((e + 3) % 3);
  (0, l.useEffect)(() => {
    if (h || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)
      return;
    let e = setTimeout(() => g(i + 1), i === 0 ? 9e3 : 6e3);
    return () => clearTimeout(e);
  }, [i, h]);
  return (0, _.jsxs)(`section`, {
    className: "mx-auto max-w-5xl px-4 pt-6 qd-about",
    id: "about",
    children: [
      (0, _.jsxs)(`div`, {
        className: `card qd-slider`,
        role: `region`,
        "aria-roledescription": `carousel`,
        "aria-label": `About the team`,
        onMouseEnter: () => p(!0),
        onMouseLeave: () => p(!1),
        onFocus: () => p(!0),
        onBlur: () => p(!1),
        onTouchStart: (e) => {
          x.current = e.touches[0].clientX;
        },
        onTouchEnd: (e) => {
          let t = e.changedTouches[0].clientX - x.current;
          Math.abs(t) > 40 && g(i + (t < 0 ? 1 : -1));
        },
        children: [
          (0, _.jsx)(`div`, {
            className: `qd-track`,
            style: { transform: `translateX(-${i * 100}%)` },
            children: [
              (0, _.jsxs)(`article`, {
                className: "qd-slide qd-banner",
                children: [
                  (0, _.jsxs)(`div`, {
                    className: "qd-text",
                    children: [
                      (0, _.jsx)(`p`, {
                        className: "label text-accent",
                        children: "About us",
                      }),
                      (0, _.jsx)(`h2`, {
                        className: "font-display qd-title",
                        children:
                          "Made by a developer and an editor, for people who caption",
                      }),
                      (0, _.jsx)(`p`, {
                        className: "text-mute",
                        children:
                          "Qureshi Designer was made by Sheraz Qureshi and Usman Qureshi. It is a free captioning studio that works in your browser, built so that captions in Urdu, Hindi and Roman Urdu follow what the speaker actually says.",
                      }),
                      (0, _.jsx)(`div`, {
                        children: (0, _.jsx)(`button`, {
                          type: `button`,
                          className: `btn btn-primary`,
                          onClick: () =>
                            document
                              .getElementById(`tool`)
                              ?.scrollIntoView({ behavior: `smooth` }),
                          children: `Start captioning`,
                        }),
                      }),
                    ],
                  }),
                  (0, _.jsxs)(`div`, {
                    className: "qd-duo",
                    children: [
                      (0, _.jsxs)(`figure`, {
                        className: "qd-duo-fig",
                        children: [
                          (0, _.jsx)(`img`, {
                            className: "qd-photo",
                            src: "/img/sheraz-qureshi.webp",
                            alt: "Sheraz Qureshi, web developer of Qureshi Designer",
                            width: 800,
                            height: 800,
                            decoding: "async",
                          }),
                          (0, _.jsxs)(`figcaption`, {
                            children: [
                              (0, _.jsx)(`strong`, {
                                children: "Sheraz Qureshi",
                              }),
                              (0, _.jsx)(`span`, { children: "Web Developer" }),
                              (0, _.jsx)(QdSocial, { n: 0 }),
                            ],
                          }),
                        ],
                      }),
                      (0, _.jsxs)(`figure`, {
                        className: "qd-duo-fig",
                        children: [
                          (0, _.jsx)(`img`, {
                            className: "qd-photo",
                            src: "/img/usman-qureshi.webp",
                            alt: "Usman Qureshi, video editor and graphic designer of Qureshi Designer",
                            width: 800,
                            height: 800,
                            decoding: "async",
                          }),
                          (0, _.jsxs)(`figcaption`, {
                            children: [
                              (0, _.jsx)(`strong`, {
                                children: "Usman Qureshi",
                              }),
                              (0, _.jsx)(`span`, {
                                children: "Video Editor and Designer",
                              }),
                              (0, _.jsx)(QdSocial, { n: 1 }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, _.jsxs)(`article`, {
                className: "qd-slide qd-person",
                children: [
                  (0, _.jsxs)(`div`, {
                    className: `qd-photo-col`,
                    children: [
                      (0, _.jsx)(`img`, {
                        className: "qd-photo",
                        src: "/img/sheraz-qureshi.webp",
                        alt: "Sheraz Qureshi, web developer, sitting and looking to the side in a dark blue blazer and white shalwar kameez",
                        width: 800,
                        height: 800,
                        loading: "lazy",
                        decoding: "async",
                      }),
                      (0, _.jsx)(QdSocial, { n: 0 }),
                    ],
                  }),
                  (0, _.jsxs)(`div`, {
                    className: "qd-text",
                    children: [
                      (0, _.jsx)(`p`, {
                        className: "label text-accent",
                        children: "Web developer",
                      }),
                      (0, _.jsx)(`h3`, {
                        className: "font-display qd-title",
                        children: "Sheraz Qureshi",
                      }),
                      (0, _.jsx)(`p`, {
                        className: "qd-role",
                        children: "Web Developer",
                      }),
                      (0, _.jsx)(`p`, {
                        className: "text-mute",
                        children:
                          "Sheraz is the web developer behind this site. He turns ideas into fast, clean web tools that open on any phone or laptop, and he keeps this studio simple enough to use without a tutorial.",
                      }),
                      (0, _.jsxs)(`ul`, {
                        className: "qd-chips",
                        "aria-label": "Skills of Sheraz Qureshi",
                        children: [
                          (0, _.jsx)(`li`, { children: "Web Development" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, _.jsxs)(`article`, {
                className: "qd-slide qd-person",
                children: [
                  (0, _.jsxs)(`div`, {
                    className: `qd-photo-col`,
                    children: [
                      (0, _.jsx)(`img`, {
                        className: "qd-photo",
                        src: "/img/usman-qureshi.webp",
                        alt: "Usman Qureshi, video editor and graphic designer, smiling in a grey hoodie under a blue sky",
                        width: 800,
                        height: 800,
                        loading: "lazy",
                        decoding: "async",
                      }),
                      (0, _.jsx)(QdSocial, { n: 1 }),
                    ],
                  }),
                  (0, _.jsxs)(`div`, {
                    className: "qd-text",
                    children: [
                      (0, _.jsx)(`p`, {
                        className: "label text-accent",
                        children: "Video and design",
                      }),
                      (0, _.jsx)(`h3`, {
                        className: "font-display qd-title",
                        children: "Usman Qureshi",
                      }),
                      (0, _.jsx)(`p`, {
                        className: "qd-role",
                        children: "Video Editor and Graphic Designer",
                      }),
                      (0, _.jsx)(`p`, {
                        className: "text-mute",
                        children:
                          "Usman works with video and visuals every day, from edits and VFX to motion graphics, shoots and brand promotions. Captions are part of almost every edit, so this tool is made with working editors in mind.",
                      }),
                      (0, _.jsxs)(`ul`, {
                        className: "qd-chips",
                        "aria-label": "Skills of Usman Qureshi",
                        children: [
                          (0, _.jsx)(`li`, { children: "Video Editing" }),
                          (0, _.jsx)(`li`, { children: "Graphic Design" }),
                          (0, _.jsx)(`li`, { children: "VFX" }),
                          (0, _.jsx)(`li`, { children: "Motion Graphics" }),
                          (0, _.jsx)(`li`, { children: "Videography" }),
                          (0, _.jsx)(`li`, { children: "Photography" }),
                          (0, _.jsx)(`li`, { children: "Brand Promotions" }),
                          (0, _.jsx)(`li`, { children: "And more" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ].map((e, t) =>
              (0, _.jsx)(
                `div`,
                {
                  className: `qd-cell`,
                  inert: t === i ? void 0 : !0,
                  children: e,
                },
                t,
              ),
            ),
          }),
          (0, _.jsxs)(`div`, {
            className: `qd-nav`,
            children: [
              (0, _.jsx)(`button`, {
                type: `button`,
                className: `btn btn-sm`,
                "aria-label": `Previous slide`,
                onClick: () => g(i - 1),
                children: `‹`,
              }),
              ["About us", "Sheraz Qureshi", "Usman Qureshi"].map((e, t) =>
                (0, _.jsx)(
                  `button`,
                  {
                    type: `button`,
                    className: `qd-dot`,
                    "aria-label": `Show ${e}`,
                    "aria-current": t === i,
                    onClick: () => g(t),
                  },
                  e,
                ),
              ),
              (0, _.jsx)(`button`, {
                type: `button`,
                className: `btn btn-sm`,
                "aria-label": `Next slide`,
                onClick: () => g(i + 1),
                children: `›`,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function QdWhy() {
  return (0, _.jsxs)(`section`, {
    className: "mx-auto max-w-5xl px-4 py-8 qd-about",
    children: [
      (0, _.jsx)(`h2`, {
        className: "font-display mb-6 text-2xl font-bold",
        children: "Why we made it",
      }),
      (0, _.jsxs)(`div`, {
        className: "grid gap-4 sm:grid-cols-3",
        children: [
          (0, _.jsxs)(`div`, {
            className: "card p-5",
            children: [
              (0, _.jsx)(`h3`, {
                className: "font-semibold",
                children: "Captions that match the voice",
              }),
              (0, _.jsx)(`p`, {
                className: "mt-1.5 text-sm text-mute",
                children:
                  "You pick the spoken language and the tool writes what is said. Silent parts of a video are skipped, so you do not get words that nobody spoke.",
              }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: "card p-5",
            children: [
              (0, _.jsx)(`h3`, {
                className: "font-semibold",
                children: "Your video stays with you",
              }),
              (0, _.jsx)(`p`, {
                className: "mt-1.5 text-sm text-mute",
                children:
                  "Your video file is not uploaded. Only its audio is sent securely to be transcribed, and we do not store it. Nothing here costs money.",
              }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: "card p-5",
            children: [
              (0, _.jsx)(`h3`, {
                className: "font-semibold",
                children: "Made for editors",
              }),
              (0, _.jsx)(`p`, {
                className: "mt-1.5 text-sm text-mute",
                children:
                  "Fix any word by hand, change the timing, pick a caption style and export a video with the captions burned in.",
              }),
            ],
          }),
        ],
      }),
      (0, _.jsxs)(`div`, {
        className: "card qd-cta",
        children: [
          (0, _.jsx)(`h2`, {
            className: "font-display text-2xl font-bold",
            children: "Try it on your next video",
          }),
          (0, _.jsx)(`p`, {
            className: "text-mute",
            children:
              "Choose Roman Urdu, Urdu or Hindi, add a clip and see the captions line up with the voice.",
          }),
          (0, _.jsx)(`button`, {
            type: `button`,
            className: `btn btn-primary`,
            onClick: () =>
              document
                .getElementById(`tool`)
                ?.scrollIntoView({ behavior: `smooth` }),
            children: `Start captioning`,
          }),
        ],
      }),
    ],
  });
}
var QdIcons = {
    Facebook: [
      "#0866FF",
      "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    ],
    X: [
      "currentColor",
      "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
    ],
    TikTok: [
      "currentColor",
      "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    ],
    Instagram: [
      "#FF0069",
      "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    ],
    YouTube: [
      "#FF0000",
      "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    ],
  },
  QdIconsLi = (QdIcons.LinkedIn = ["#0A66C2", "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"]),
  QdPeople = [
    [
      "Sheraz Qureshi",
      [
        ["Facebook", "https://www.facebook.com/sherazqureshi62"],
        ["X", "https://x.com/sherazqureshi62"],
        ["TikTok", "https://www.tiktok.com/@sherazqureshi622"],
        ["Instagram", "https://www.instagram.com/sherazqureshi622/"],
        ["YouTube", "https://www.youtube.com/@sherazqureshi622/"],
        ["LinkedIn", "https://pk.linkedin.com/in/sherazqureshi622"],
      ],
    ],
    [
      "Usman Qureshi",
      [
        ["Instagram", "https://www.instagram.com/uqeditorofficial"],
        ["Facebook", "https://www.facebook.com/Uqeditor"],
        ["TikTok", "https://www.tiktok.com/@uqeditorofficial"],
      ],
    ],
  ];
function QdSocial({ n }) {
  let [e, t] = QdPeople[n];
  return (0, _.jsx)(`div`, {
    className: `qd-social`,
    children: t.map(([t, n]) =>
      (0, _.jsx)(
        `a`,
        {
          href: n,
          target: `_blank`,
          rel: `me noopener`,
          title: t,
          "aria-label": `${e} on ${t}`,
          children: (0, _.jsx)(`svg`, {
            viewBox: `0 0 24 24`,
            width: 20,
            height: 20,
            fill: QdIcons[t][0],
            "aria-hidden": `true`,
            children: (0, _.jsx)(`path`, { d: QdIcons[t][1] }),
          }),
        },
        t,
      ),
    ),
  });
}
var QdBest = (k, v) => {
    try {
      let e = +localStorage.getItem(`qd-best-` + k) || 0;
      return v > e ? (localStorage.setItem(`qd-best-` + k, v), v) : e;
    } catch {
      return v || 0;
    }
  },
  QdInk = (e) =>
    getComputedStyle(document.documentElement).getPropertyValue(e).trim() ||
    `#ffb62e`;
function QdSnake() {
  let c = (0, l.useRef)(null),
    g = (0, l.useRef)(null),
    [s, S] = (0, l.useState)({ on: !1, over: !1, score: 0 });
  let draw = () => {
    let e = c.current,
      t = g.current;
    if (!e || !t) return;
    let n = e.getContext(`2d`);
    (n.clearRect(0, 0, 300, 300),
      (n.font = `15px sans-serif`),
      (n.textAlign = `center`),
      (n.textBaseline = `middle`),
      n.fillText(`🍎`, t.food[0] * 20 + 10, t.food[1] * 20 + 11),
      t.body.forEach((e, t) => {
        ((n.fillStyle = QdInk(t ? `--violet` : `--accent`)),
          n.beginPath(),
          n.arc(e[0] * 20 + 10, e[1] * 20 + 10, t ? 8.5 : 10, 0, Math.PI * 2),
          n.fill());
      }));
  };
  let turn = (e, t) => {
    let n = g.current;
    n && (e !== -n.dir[0] || t !== -n.dir[1]) && (n.next = [e, t]);
  };
  let food = (e) => {
    for (;;) {
      let t = [(Math.random() * 15) | 0, (Math.random() * 15) | 0];
      if (!e.some((e) => e[0] === t[0] && e[1] === t[1])) return t;
    }
  };
  let start = () => {
    let e = [
      [5, 7],
      [4, 7],
      [3, 7],
    ];
    ((g.current = {
      body: e,
      dir: [1, 0],
      next: [1, 0],
      food: food(e),
      score: 0,
    }),
      S({ on: !0, over: !1, score: 0 }),
      draw());
  };
  (0, l.useEffect)(() => {
    if (!s.on) return;
    let e = setInterval(() => {
      let t = g.current;
      if (document.hidden) return;
      t.dir = t.next;
      let n = [
          (t.body[0][0] + t.dir[0] + 15) % 15,
          (t.body[0][1] + t.dir[1] + 15) % 15,
        ],
        r = n[0] === t.food[0] && n[1] === t.food[1];
      if (
        (r ? t.body : t.body.slice(0, -1)).some(
          (e) => e[0] === n[0] && e[1] === n[1],
        )
      ) {
        (clearInterval(e), S({ on: !1, over: !0, score: t.score }));
        return;
      }
      (t.body.unshift(n),
        r
          ? (t.score++,
            (t.food = food(t.body)),
            S({ on: !0, over: !1, score: t.score }))
          : t.body.pop(),
        draw());
    }, 160);
    let t = (e) => {
      let t = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
      }[e.key];
      t && (e.preventDefault(), turn(...t));
    };
    return (
      window.addEventListener(`keydown`, t),
      () => {
        (clearInterval(e), window.removeEventListener(`keydown`, t));
      }
    );
  }, [s.on]);
  let p = (0, l.useRef)(null);
  return (0, _.jsxs)(`div`, {
    className: `qd-stage`,
    children: [
      (0, _.jsxs)(`p`, {
        className: `text-sm text-mute`,
        children: [`Score `, s.score, ` · Best `, QdBest(`snake`, s.score)],
      }),
      (0, _.jsx)(`canvas`, {
        ref: c,
        width: 300,
        height: 300,
        className: `qd-board`,
        "aria-label": `Snake game board`,
        onPointerDown: (e) => {
          p.current = [e.clientX, e.clientY];
        },
        onPointerUp: (e) => {
          let t = p.current;
          if (!t) return;
          let n = e.clientX - t[0],
            r = e.clientY - t[1];
          Math.max(Math.abs(n), Math.abs(r)) > 18 &&
            (Math.abs(n) > Math.abs(r)
              ? turn(Math.sign(n), 0)
              : turn(0, Math.sign(r)));
        },
      }),
      s.on
        ? (0, _.jsx)(`div`, {
            className: `qd-pad`,
            children: [
              [`←`, -1, 0, `Left`],
              [`↑`, 0, -1, `Up`],
              [`↓`, 0, 1, `Down`],
              [`→`, 1, 0, `Right`],
            ].map(([e, t, n, r]) =>
              (0, _.jsx)(
                `button`,
                {
                  type: `button`,
                  className: `btn`,
                  "aria-label": r,
                  onClick: () => turn(t, n),
                  children: e,
                },
                r,
              ),
            ),
          })
        : (0, _.jsx)(`button`, {
            type: `button`,
            className: `btn btn-primary`,
            onClick: start,
            children: s.over ? `Play again` : `Start`,
          }),
      (0, _.jsx)(`p`, {
        className: `text-xs text-mute`,
        children: `Swipe, use arrow keys or tap the buttons`,
      }),
    ],
  });
}
function QdMemory() {
  let deal = () =>
      [`🌸`, `🦋`, `🍓`, `🐱`, `🌙`, `⭐`]
        .flatMap((e) => [e, e])
        .map((e) => [Math.random(), e])
        .sort((e, t) => e[0] - t[0])
        .map((e) => e[1]),
    [c, C] = (0, l.useState)(deal),
    [o, O] = (0, l.useState)([]),
    [d, D] = (0, l.useState)([]),
    [m, M] = (0, l.useState)(0);
  (0, l.useEffect)(() => {
    if (o.length < 2) return;
    let e = setTimeout(() => {
      (c[o[0]] === c[o[1]] && D((e) => [...e, ...o]), O([]));
    }, 700);
    return () => clearTimeout(e);
  }, [o]);
  let won = d.length === c.length;
  return (0, _.jsxs)(`div`, {
    className: `qd-stage`,
    children: [
      (0, _.jsx)(`p`, {
        className: `text-sm text-mute`,
        children: won
          ? `All pairs found in ${m} moves 🎉`
          : `Find the pairs · Moves ${m}`,
      }),
      (0, _.jsx)(`div`, {
        className: `qd-cards`,
        children: c.map((e, t) => {
          let n = o.includes(t) || d.includes(t);
          return (0, _.jsx)(
            `button`,
            {
              type: `button`,
              "data-open": n,
              "aria-label": n ? `Card ${e}` : `Hidden card ${t + 1}`,
              onClick: () => {
                n || o.length > 1 || (O([...o, t]), o.length === 1 && M(m + 1));
              },
              children: n ? e : ``,
            },
            t,
          );
        }),
      }),
      (0, _.jsx)(`button`, {
        type: `button`,
        className: `btn btn-sm`,
        onClick: () => {
          (C(deal()), O([]), D([]), M(0));
        },
        children: `New game`,
      }),
    ],
  });
}
function QdBalloons() {
  let c = (0, l.useRef)(null),
    g = (0, l.useRef)([]),
    n = (0, l.useRef)(0),
    [s, S] = (0, l.useState)({ on: !1, over: !1, score: 0, left: 30 });
  (0, l.useEffect)(() => {
    if (!s.on) return;
    let e = c.current.getContext(`2d`),
      t,
      r = performance.now(),
      i = 0,
      a = 30,
      o = r,
      u = (d) => {
        let f = Math.min(0.05, Math.max(0, (d - r) / 1e3));
        ((r = d),
          (i -= f),
          i <= 0 &&
            ((i = 0.55),
            g.current.push({
              x: 30 + Math.random() * 240,
              y: 330,
              r: 18 + Math.random() * 9,
              v: 55 + Math.random() * 60,
              h: Math.random() * 360,
            })),
          e.clearRect(0, 0, 300, 300),
          (g.current = g.current.filter((e) => e.y > -40)));
        for (let t of g.current)
          ((t.y -= t.v * f),
            (e.fillStyle = `hsl(${t.h},85%,62%)`),
            e.beginPath(),
            e.ellipse(t.x, t.y, t.r * 0.85, t.r, 0, 0, Math.PI * 2),
            e.fill(),
            (e.strokeStyle = `#8888`),
            e.beginPath(),
            e.moveTo(t.x, t.y + t.r),
            e.quadraticCurveTo(t.x + 6, t.y + t.r + 10, t.x, t.y + t.r + 20),
            e.stroke(),
            (e.fillStyle = `#fff8`),
            e.beginPath(),
            e.arc(
              t.x - t.r * 0.3,
              t.y - t.r * 0.35,
              t.r * 0.18,
              0,
              Math.PI * 2,
            ),
            e.fill());
        f && (a -= f);
        let p = Math.max(0, Math.ceil(a));
        (S((e) => (e.left === p ? e : { ...e, left: p })),
          a > 0
            ? (t = requestAnimationFrame(u))
            : S((e) => ({ ...e, on: !1, over: !0, left: 0 })));
      };
    return ((t = requestAnimationFrame(u)), () => cancelAnimationFrame(t));
  }, [s.on]);
  let pop = (e) => {
    if (!s.on) return;
    let t = c.current.getBoundingClientRect(),
      n = ((e.clientX - t.left) * 300) / t.width,
      r = ((e.clientY - t.top) * 300) / t.height;
    for (let e = g.current.length - 1; e >= 0; e--) {
      let t = g.current[e];
      if (Math.hypot(t.x - n, t.y - r) < t.r + 8) {
        (g.current.splice(e, 1), S((e) => ({ ...e, score: e.score + 1 })));
        break;
      }
    }
  };
  return (0, _.jsxs)(`div`, {
    className: `qd-stage`,
    children: [
      (0, _.jsxs)(`p`, {
        className: `text-sm text-mute`,
        children: [
          `Popped `,
          s.score,
          ` · Time `,
          s.left,
          `s · Best `,
          QdBest(`pop`, s.score),
        ],
      }),
      (0, _.jsx)(`canvas`, {
        ref: c,
        width: 300,
        height: 300,
        className: `qd-board`,
        "aria-label": `Balloon pop game board`,
        onPointerDown: pop,
      }),
      (0, _.jsx)(`button`, {
        type: `button`,
        className: `btn btn-primary`,
        disabled: s.on,
        onClick: () => {
          ((g.current = []), S({ on: !0, over: !1, score: 0, left: 30 }));
        },
        children: s.on ? `Tap the balloons` : s.over ? `Play again` : `Start`,
      }),
    ],
  });
}
function QdGames() {
  let [e, t] = (0, l.useState)(`pop`);
  return (0, _.jsxs)(`section`, {
    className: `card qd-games`,
    "aria-label": `Games to play while you wait`,
    children: [
      (0, _.jsx)(`h3`, {
        className: `font-display text-lg font-bold`,
        children: `Play while you wait`,
      }),
      (0, _.jsx)(`p`, {
        className: `text-xs text-mute`,
        children: `Your captions keep processing in the background. These games use no internet.`,
      }),
      (0, _.jsx)(`div`, {
        className: `qd-tabs`,
        role: `tablist`,
        children: [
          [`pop`, `🎈 Balloon Pop`],
          [`snake`, `🐍 Snake`],
          [`memory`, `🧠 Memory`],
        ].map(([n, r]) =>
          (0, _.jsx)(
            `button`,
            {
              type: `button`,
              role: `tab`,
              "aria-selected": e === n,
              className: `btn btn-sm`,
              onClick: () => t(n),
              children: r,
            },
            n,
          ),
        ),
      }),
      e === `pop`
        ? (0, _.jsx)(QdBalloons, {})
        : e === `snake`
          ? (0, _.jsx)(QdSnake, {})
          : (0, _.jsx)(QdMemory, {}),
    ],
  });
}
function QdWait({ children: e }) {
  (0, l.useEffect)(() => {
    window.scrollTo(0, 0);
  }, []);
  return (0, _.jsxs)(`main`, {
    className: `mx-auto max-w-xl px-4 py-8`,
    children: [e, (0, _.jsx)(QdGames, {})],
  });
}
var qdTpl = (id) => Ji.find((x) => x.id === id);
var qdReduce = () => {
  try {
    return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
  } catch {
    return !1;
  }
};
var QdTpls = [`lime-stack`, `glow-single`, `lime-pop`, `serif-bold-mix`, `lime-wide`, `sunburst`, `cream-build`, `brand-shoot`, `red-alert`, `mega-outline`, `yellow-bar`, `highlighter`, `scatter-stagger`, `neon-key`];
var QdBg = [
  [`#1d2a48`, `#4a2a3e`],
  [`#10282a`, `#1d2a48`],
  [`#3b1f3f`, `#14142b`],
  [`#3a2a14`, `#1a1a2e`],
  [`#102a3a`, `#2a1740`],
];
async function qdPrep(id) {
  let a = H({ ...qi, lineHeight: 1.25 }, id),
    o = {
      ...a,
      fontSize: Math.min(18, a.fontSize * 1.3),
      position: 0.55,
      maxWidth: Math.min(a.maxWidth, 90),
    };
  return (await m(o), o);
}
function qdPaint(cv, st, tpl, t, bgi) {
  let c = cv.getContext(`2d`);
  if (!c) return;
  let w = cv.width,
    h = cv.height,
    g = c.createLinearGradient(0, 0, w, h);
  (g.addColorStop(0, QdBg[bgi % QdBg.length][0]),
    g.addColorStop(1, QdBg[bgi % QdBg.length][1]),
    (c.fillStyle = g),
    c.fillRect(0, 0, w, h));
  let blob = (x, y, r, col) => {
    let q = c.createRadialGradient(x, y, 0, x, y, r);
    (q.addColorStop(0, col), q.addColorStop(1, `rgba(0,0,0,0)`), (c.fillStyle = q), c.fillRect(0, 0, w, h));
  };
  (blob(w * 0.25, h * 0.3, w * 0.7, `rgba(255,170,60,0.45)`), blob(w * 0.85, h * 0.7, w * 0.8, `rgba(70,190,255,0.3)`));
  let words = ca[tpl.tab].ltr,
    cap = { id: `qd-` + tpl.id, start: 0, end: words.length * 0.5, words: words.map((x, i) => ({ id: `w${i}`, text: x, start: i * 0.5, end: (i + 1) * 0.5 })) };
  Dr(c, w, h, t, [cap], st);
}
var qdCfg = {};
function QdMon({ id, w = 270, h = 480, cls = `` }) {
  let cv = (0, l.useRef)(null),
    [ok, setOk] = (0, l.useState)(0),
    [vis, setVis] = (0, l.useState)(!0);
  return (
    (0, l.useEffect)(() => {
      let dead = !1;
      return (
        (async () => {
          qdCfg[id] || (qdCfg[id] = await qdPrep(id));
          dead || setOk((x) => x + 1);
        })(),
        () => {
          dead = !0;
        }
      );
    }, [id]),
    (0, l.useEffect)(() => {
      let e = cv.current;
      if (!e || typeof IntersectionObserver > `u`) return;
      let io = new IntersectionObserver((es) => setVis(es.some((x) => x.isIntersecting)));
      return (io.observe(e), () => io.disconnect());
    }, []),
    (0, l.useEffect)(() => {
      let st = qdCfg[id],
        tpl = qdTpl(id);
      if (!st || !tpl || !vis || !cv.current) return;
      let raf = 0,
        last = 0,
        n = ca[tpl.tab].ltr.length * 0.5 + 0.8,
        loop = (ts) => {
          ts - last > 60 && ((last = ts), cv.current && qdPaint(cv.current, st, tpl, qdReduce() ? ca[tpl.tab].active * 0.5 + 0.3 : (ts / 1000) % n, QdTpls.indexOf(id)));
          raf = requestAnimationFrame(loop);
        };
      return ((raf = requestAnimationFrame(loop)), () => cancelAnimationFrame(raf));
    }, [id, ok, vis]),
    PH(`canvas`, { ref: cv, width: w, height: h, className: `qd-mon-cv ` + cls, "aria-hidden": !0 })
  );
}
function QdReel() {
  let ids = QdTpls.filter((x) => qdTpl(x)),
    [i, setI] = (0, l.useState)(0);
  return (
    (0, l.useEffect)(() => {
      if (qdReduce()) return;
      let t = setInterval(() => setI((x) => (x + 1) % ids.length), 3600);
      return () => clearInterval(t);
    }, [ids.length]),
    PH(
      `div`,
      { className: `qd-reel` },
      PH(`div`, { className: `qd-reel-top` }, PH(`span`, { className: `qd-rec` }), `PROGRAM`, PH(`b`, null, qdTpl(ids[i]).name)),
      PH(QdMon, { id: ids[i] }),
      PH(`div`, { className: `qd-tl`, "aria-hidden": !0 }, PH(`i`, { className: `qd-ph` }), [0, 1, 2, 3, 4, 5].map((k) => PH(`s`, { key: k, style: { "--k": k } }))),
    )
  );
}
function QdStyles() {
  let ids = QdTpls.filter((x) => qdTpl(x)),
    [i, setI] = (0, l.useState)(0),
    [hov, setHov] = (0, l.useState)(!1);
  return (
    (0, l.useEffect)(() => {
      if (hov || qdReduce()) return;
      let t = setInterval(() => setI((x) => (x + 1) % ids.length), 4200);
      return () => clearInterval(t);
    }, [hov, ids.length]),
    PH(
      `section`,
      { id: `styles`, className: `qd-sec qd-styles` },
      PH(`p`, { className: `qd-kick qd-rv` }, `02  /  STYLES`),
      PH(`h2`, { className: `qd-h2 qd-rv font-display` }, `120+ caption styles. `, PH(`span`, { className: `gradient-text` }, `Every setting yours.`)),
      PH(
        `div`,
        { className: `qd-picker`, onMouseEnter: () => setHov(!0), onMouseLeave: () => setHov(!1) },
        PH(
          `ul`,
          { className: `qd-plist`, role: `listbox`, "aria-label": `Caption styles` },
          ids.map((id, k) =>
            PH(
              `li`,
              { key: id },
              PH(`button`, { className: k === i ? `on` : ``, role: `option`, "aria-selected": k === i, onClick: () => setI(k) }, PH(`em`, null, String(k + 1).padStart(2, `0`)), PH(`span`, null, PH(`b`, null, qdTpl(id).name), PH(`small`, null, qdTpl(id).blurb))),
            ),
          ),
        ),
        PH(`div`, { className: `qd-stage` }, PH(QdMon, { id: ids[i], w: 360, h: 640 }), PH(`p`, { className: `qd-stage-n` }, `Colour, size, font, position and timing stay editable for every style.`)),
      ),
    )
  );
}
function QdLang() {
  let list = Wn.filter((w) => w.code !== `auto`),
    row = list.concat(list);
  return PH(
    `section`,
    { id: `languages`, className: `qd-sec qd-lang` },
    PH(`p`, { className: `qd-kick qd-rv` }, `01  /  LANGUAGES`),
    PH(`h2`, { className: `qd-h2 qd-rv font-display` }, `Captions that follow `, PH(`span`, { className: `gradient-text` }, `how you speak`)),
    PH(`p`, { className: `qd-lead qd-rv` }, `Pick the spoken language and the words come out in it: Urdu, Hindi, Roman Urdu and more.`),
    PH(`div`, { className: `qd-tick`, "aria-hidden": !0 }, PH(`div`, { className: `qd-tick-in` }, row.map((w, k) => PH(`span`, { key: k }, w.label.split(` (`)[0], PH(`i`, { dir: `auto` }, w.native))))),
    PH(`ul`, { className: `sr-only` }, list.map((w) => PH(`li`, { key: w.code }, w.label))),
  );
}
function QdQuote() {
  return PH(
    `section`,
    { className: `qd-sec qd-quote` },
    PH(`p`, { className: `qd-kick qd-rv` }, `03  /  PRIVACY`),
    PH(`p`, { className: `qd-quote-t qd-rv font-display` }, `Your video stays `, PH(`span`, { className: `gradient-text` }, `on your device.`)),
    PH(`p`, { className: `qd-lead qd-rv` }, `Editing and export run inside this browser tab. Only the audio is sent, securely, to be transcribed.`),
  );
}
var QdStoryText = `Qureshi Designer was built by Sheraz Qureshi and Usman Qureshi, a web developer and a video editor. Captions for Urdu, Hindi and Roman Urdu are often an afterthought. We wanted captions that follow what the speaker really says, look good enough to post, and never ask your video to leave your phone or laptop. So we built the tool we wanted to edit with, and we keep improving it with every video we caption ourselves.`;
function QdStory() {
  return PH(
    `section`,
    { className: `qd-sec qd-story` },
    PH(`p`, { className: `qd-kick qd-rv` }, `04  /  WHY`),
    PH(`h2`, { className: `qd-h2 qd-rv font-display` }, `Why we built `, PH(`span`, { className: `gradient-text` }, `Qureshi Designer`)),
    PH(`p`, { className: `qd-story-p` }, QdStoryText.split(` `).map((w, i) => PH(`span`, { key: i, className: `qd-sw` }, w + ` `))),
  );
}
function QdFx() {
  return (
    (0, l.useEffect)(() => {
      let reduce = qdReduce(),
        root = document.documentElement,
        els = [...document.querySelectorAll(`.qd-rv`)],
        io = null;
      if (reduce || typeof IntersectionObserver > `u`) els.forEach((e) => e.classList.add(`in`));
      else {
        root.classList.add(`qd-fx`);
        io = new IntersectionObserver(
          (es) =>
            es.forEach((en) => {
              en.isIntersecting && (en.target.classList.add(`in`), io.unobserve(en.target));
            }),
          { threshold: 0.12, rootMargin: `0px 0px -6% 0px` },
        );
        els.forEach((e) => io.observe(e));
      }
      let hero = document.querySelector(`.qd-hero-in`),
        story = document.querySelector(`.qd-story`),
        words = [...document.querySelectorAll(`.qd-sw`)],
        raf = 0,
        upd = () => {
          raf = 0;
          let vh = window.innerHeight;
          els.forEach((e) => {
            !e.classList.contains(`in`) && e.getBoundingClientRect().top < vh * 0.92 && e.classList.add(`in`);
          });
          if (hero && !reduce) {
            let r = hero.getBoundingClientRect(),
              p = Math.min(1, Math.max(0, -r.top / (r.height * 0.85)));
            hero.style.setProperty(`--hp`, p.toFixed(3));
          }
          if (story && words.length) {
            let r = story.getBoundingClientRect(),
              p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55 + r.height * 0.45))),
              k = words.length;
            words.forEach((w, i) => {
              let o = reduce ? 1 : Math.min(1, Math.max(0, p * (k + 6) - i) / 4);
              w.style.opacity = (0.16 + 0.84 * o).toFixed(2);
            });
          }
        },
        onScroll = () => {
          raf || (raf = requestAnimationFrame(upd));
        };
      return (
        window.addEventListener(`scroll`, onScroll, { passive: !0 }),
        window.addEventListener(`resize`, onScroll),
        upd(),
        () => {
          (window.removeEventListener(`scroll`, onScroll), window.removeEventListener(`resize`, onScroll), io && io.disconnect(), root.classList.remove(`qd-fx`), raf && cancelAnimationFrame(raf));
        }
      );
    }, []),
    null
  );
}

function ai({ children: e }) {
  let { t } = S(),
    n = ue() === !0;
  return (0, _.jsxs)(`div`, {
    children: [
      (0, _.jsx)(QdAbout, {}),
      PH(
        `section`,
        { id: `tool`, className: `hero-glow qd-hero` },
        PH(`div`, { className: `qd-hero-bg`, "aria-hidden": !0 }),
        PH(
          `div`,
          { className: `qd-hero-in qd-split` },
          PH(
            `div`,
            { className: `qd-copy` },
            PH(`p`, { className: `qd-kick` }, `00  /  `, t(`tagline`)),
            PH(`h1`, { className: `qd-h1 font-display` }, `Captions that look `, PH(`span`, { className: `gradient-text` }, `designed`), `, made in your browser`),
            PH(`p`, { className: `qd-sub` }, `Upload a video, let the AI write the captions in your language, polish every word, style it and export. Free to use, and your video file stays on your device.`),
            PH(
              `div`,
              { className: `qd-cta-row` },
              PH(`a`, { href: `#upload`, className: `btn btn-primary qd-cta`, onClick: (ev) => { let u = document.getElementById(`upload`); u && (ev.preventDefault(), u.scrollIntoView({ behavior: `smooth`, block: `center` })); } }, t(`start`)),
              PH(`a`, { href: `#styles`, className: `btn qd-cta` }, `Browse styles`),
            ),
            PH(`ul`, { className: `qd-trust` }, [`Works in your browser`, `Video stays on your device`, `Free to use`].map((x) => PH(`li`, { key: x }, x))),
          ),
          PH(QdReel, null),
        ),
      ),
      PH(`div`, { id: `upload`, className: `qd-upload` }, e),
      PH(QdLang, null),
      PH(QdStyles, null),
      PH(QdQuote, null),
      (0, _.jsx)(QdWhy, {}),
      (0, _.jsxs)(`section`, {
        className: `mx-auto max-w-5xl px-4 py-12`,
        id: `features`,
        children: [
          (0, _.jsx)(`h2`, {
            className: `font-display mb-6 text-2xl font-bold qd-rv`,
            children: t(`features`),
          }),
          (0, _.jsx)(`div`, {
            className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3`,
            children: ti.map(([e, t], qi2) =>
              (0, _.jsxs)(
                `div`,
                {
                  style: { "--i": qi2 },
                  className: `card p-5 qd-rv qd-lift`,
                  children: [
                    (0, _.jsx)(`h3`, {
                      className: `font-semibold`,
                      children: e,
                    }),
                    (0, _.jsx)(`p`, {
                      className: `mt-1.5 text-sm text-mute`,
                      children: t,
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
      (0, _.jsxs)(`section`, {
        className: `mx-auto max-w-5xl px-4 py-8`,
        id: `how`,
        children: [
          (0, _.jsx)(`h2`, {
            className: `font-display mb-6 text-2xl font-bold qd-rv`,
            children: t(`how`),
          }),
          (0, _.jsx)(`ol`, {
            className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-4`,
            children: ni.map(([e, t], n) =>
              (0, _.jsxs)(
                `li`,
                {
                  style: { "--i": n },
                  className: `card p-5 qd-rv qd-lift`,
                  children: [
                    (0, _.jsx)(`span`, {
                      className: `font-display text-3xl font-extrabold text-accent`,
                      children: n + 1,
                    }),
                    (0, _.jsx)(`h3`, {
                      className: `mt-1 font-semibold`,
                      children: e,
                    }),
                    (0, _.jsx)(`p`, {
                      className: `mt-1 text-sm text-mute`,
                      children: t,
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
      PH(QdStory, null),
      (0, _.jsx)(`section`, {
        className: `mx-auto max-w-5xl px-4 py-8`,
        children: (0, _.jsxs)(`div`, {
          className: `card p-5`,
          children: [
            (0, _.jsx)(`h2`, {
              className: `font-display text-lg font-bold`,
              children: `An honest note about speed`,
            }),
            (0, _.jsx)(`p`, {
              className: `mt-2 text-sm text-mute`,
              children: `Transcription runs on a cloud speech AI, so it does not depend on your device. Editing and video export run on your device, so a phone or an older computer can take longer to render. An optional on-device Whisper model (about 39 MB for Lite, 73 MB for Fast and 238 MB for Accurate on phones and CPU) is kept as an offline backup.`,
            }),
            (0, _.jsxs)(`ul`, {
              className: `mt-4 grid gap-2 sm:grid-cols-3`,
              children: [
                (0, _.jsx)(ii, {
                  ok: n,
                  label: `WebGPU`,
                  hint: n
                    ? `available, fast transcription`
                    : `not available, CPU mode will be slower`,
                }),
                (0, _.jsx)(ii, {
                  ok: Wr(),
                  label: `MP4 export`,
                  hint: Wr()
                    ? `fast, frame-accurate`
                    : `fallback: real-time recording`,
                }),
                (0, _.jsx)(ii, {
                  ok: ae(),
                  label: `Multithreading`,
                  hint: ae() ? `enabled` : `limited in this context`,
                }),
              ],
            }),
          ],
        }),
      }),
      (0, _.jsxs)(`section`, {
        className: `mx-auto max-w-3xl px-4 py-10`,
        id: `faq`,
        children: [
          (0, _.jsx)(`h2`, {
            className: `font-display mb-4 text-2xl font-bold`,
            children: t(`faq`),
          }),
          (0, _.jsx)(`div`, {
            className: `space-y-2`,
            children: ri.map(([e, t]) =>
              (0, _.jsxs)(
                `details`,
                {
                  className: `card group p-4`,
                  children: [
                    (0, _.jsx)(`summary`, {
                      className: `cursor-pointer font-semibold`,
                      children: e,
                    }),
                    (0, _.jsx)(`p`, {
                      className: `mt-2 text-sm text-mute`,
                      children: t,
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
        ],
      }),
      (0, _.jsx)(`footer`, {
        className: `border-t border-line py-8 text-center text-sm text-mute`,
        children: (0, _.jsxs)(`p`, {
          children: [
            (0, _.jsx)(`span`, { className: `wordmark`, children: `Qureshi` }),
            ` Designer. Free to use. Cloud speech AI with an offline Whisper backup by OpenAI. Made by Sheraz Qureshi and Usman Qureshi.`,
          ],
        }),
      }),
      PH(QdFx, null),
    ],
  });
}
function oi(e) {
  let [t, n] = (0, l.useState)(e),
    r = (0, l.useRef)([]),
    i = (0, l.useRef)([]),
    [, a] = (0, l.useState)(0),
    o = (0, l.useRef)(t);
  return (
    (o.current = t),
    {
      state: t,
      commit: (0, l.useCallback)((e) => {
        (r.current.push(o.current),
          r.current.length > 100 && r.current.shift(),
          (i.current = []),
          n(e),
          a((e) => e + 1));
      }, []),
      replace: (0, l.useCallback)((e) => n(e), []),
      checkpoint: (0, l.useCallback)(() => {
        (r.current.push(o.current),
          r.current.length > 100 && r.current.shift(),
          (i.current = []),
          a((e) => e + 1));
      }, []),
      undo: (0, l.useCallback)(() => {
        let e = r.current.pop();
        e !== void 0 && (i.current.push(o.current), n(e), a((e) => e + 1));
      }, []),
      redo: (0, l.useCallback)(() => {
        let e = i.current.pop();
        e !== void 0 && (r.current.push(o.current), n(e), a((e) => e + 1));
      }, []),
      reset: (0, l.useCallback)((e) => {
        ((r.current = []), (i.current = []), n(e), a((e) => e + 1));
      }, []),
      canUndo: r.current.length > 0,
      canRedo: i.current.length > 0,
    }
  );
}
var si = (0, l.forwardRef)(function (e, t) {
    let n = (0, l.useRef)(null),
      r = (0, l.useRef)(null),
      i = (0, l.useRef)({ t: 0, playing: !1, last: 0 }),
      a = (0, l.useRef)(e);
    a.current = e;
    let [o, s] = (0, l.useState)(1),
      [c, u] = (0, l.useState)(0),
      { w: d, h: f } = Ur(e.aspect, `720p`),
      p = 640 / Math.max(d, f),
      h = Math.round(d * p),
      g = Math.round(f * p);
    let qStage = (0, l.useRef)(null),
      qWrap = (0, l.useRef)(null),
      qOv = (0, l.useRef)(null),
      qBound = (0, l.useRef)(null),
      [qBox, qSetBox] = (0, l.useState)({ w: 0, h: 0 }),
      [qSafe, qSetSafe] = (0, l.useState)(!1);
    (0, l.useEffect)(() => {
      let el = qStage.current;
      if (!el) return;
      let ro = new ResizeObserver(() => {
        let r2 = el.getBoundingClientRect();
        qSetBox({ w: r2.width, h: r2.height });
      });
      ro.observe(el);
      return () => ro.disconnect();
    }, []);
    let qRatio = h / g,
      qW = Math.max(60, Math.min(qBox.w || h, (qBox.h || g) * qRatio)),
      qH = qW / qRatio,
      qGeom = (ev) => {
        let cv = n.current,
          wrap = qWrap.current;
        if (!cv || !wrap) return null;
        let rect = wrap.getBoundingClientRect();
        return {
          cw: cv.width,
          ch: cv.height,
          pt: (e2) => ({ x: ((e2.clientX - rect.left) / rect.width) * cv.width, y: ((e2.clientY - rect.top) / rect.height) * cv.height }),
        };
      },
      qLocal = (B, q) => {
        let rad = (B.rot * Math.PI) / 180,
          dx = q.x - B.cx,
          dy = q.y - B.cy;
        return { x: dx * Math.cos(rad) + dy * Math.sin(rad), y: -dx * Math.sin(rad) + dy * Math.cos(rad) };
      },
      qInside = (B, q) => {
        let L = qLocal(B, q);
        return Math.abs(L.x) <= (B.w * B.s) / 2 + 18 && Math.abs(L.y) <= (B.h * B.s) / 2 + 12;
      },
      qHover = (ev) => {
        let G = qGeom(ev),
          B = qBound.current;
        if (!G || !B || !a.current.onTf || !qWrap.current) return;
        qWrap.current.style.cursor = qInside(B, G.pt(ev)) ? `move` : `default`;
      },
      qDown = (ev) => {
        let A = a.current;
        if (!A.onTf || ev.button > 0) return;
        let G = qGeom(ev),
          B = qBound.current;
        if (!G) return;
        let P = G.pt(ev),
          mode = ev.target.getAttribute && ev.target.getAttribute(`data-h`);
        if (!B) return;
        if (!mode) {
          if (qInside(B, P)) mode = `move`;
          else {
            A.selectedId && A.onPick && A.onPick(null);
            return;
          }
        }
        ev.preventDefault();
        ev.stopPropagation();
        A.selectedId !== B.id && A.onPick(B.id);
        let cap = A.captions.find((k) => k.id === B.id);
        if (!cap) return;
        let st = A.style,
          tf = cap.tf || {},
          base = { x: tf.x ?? st.posX ?? 50, y: tf.y ?? st.position * 100, s: tf.s ?? 1, r: tf.r ?? 0, w: tf.w ?? st.maxWidth },
          dist0 = Math.max(10, Math.hypot(P.x - B.cx, P.y - B.cy)),
          started = !1,
          R = (v) => Math.round(v * 10) / 10,
          mv = (e2) => {
            let Q = G.pt(e2);
            if (!started) {
              if (Math.hypot(Q.x - P.x, Q.y - P.y) < 2) return;
              started = !0;
              A.onCheckpoint();
            }
            let patch;
            if (mode === `move`) {
              let nx = base.x + ((Q.x - P.x) / G.cw) * 100,
                ny = base.y + ((Q.y - P.y) / G.ch) * 100;
              e2.shiftKey && (Math.abs(Q.x - P.x) > Math.abs(Q.y - P.y) ? (ny = base.y) : (nx = base.x));
              Math.abs(nx - 50) < 1.2 && (nx = 50);
              Math.abs(ny - 50) < 1.2 && (ny = 50);
              patch = { x: R(nx), y: R(ny) };
            } else if (mode === `rot`) {
              let ang = (Math.atan2(Q.y - B.cy, Q.x - B.cx) * 180) / Math.PI + 90,
                r2 = ang - (st.tilt || 0);
              r2 = ((((r2 + 180) % 360) + 360) % 360) - 180;
              e2.shiftKey && (r2 = Math.round(r2 / 15) * 15);
              patch = { r: R(r2) };
            } else if (mode === `e` || mode === `w`) {
              let L0 = qLocal(B, P),
                L1 = qLocal(B, Q),
                dl = (L1.x - L0.x) * (mode === `e` ? 1 : -1);
              patch = { w: R(Math.max(12, Math.min(100, base.w + ((dl * 2) / (G.cw * base.s)) * 100))) };
            } else {
              let sc = Math.max(0.15, Math.min(8, (base.s * Math.hypot(Q.x - B.cx, Q.y - B.cy)) / dist0));
              patch = { s: Math.round(sc * 100) / 100 };
            }
            A.onTf(B.id, patch);
          },
          up = () => {
            window.removeEventListener(`pointermove`, mv);
            window.removeEventListener(`pointerup`, up);
          };
        window.addEventListener(`pointermove`, mv);
        window.addEventListener(`pointerup`, up);
      };
    (0, l.useEffect)(() => {
      m(e.style).then(() => {
        (Or(), u((e) => e + 1));
      });
    }, [
      e.style.font,
      e.style.fontWeight,
      e.style.keyFont,
      e.style.italic,
      e.style.keyItalic,
    ]);
    let v = () => !!r.current && !!a.current.mediaUrl,
      y = () => (v() ? r.current.currentTime : i.current.t),
      b = () => (v() ? !r.current.paused : i.current.playing);
    ((0, l.useImperativeHandle)(t, () => ({
      getTime: y,
      isPlaying: b,
      seek: (e) => {
        let t = a.current.duration,
          n = Math.max(0, Math.min(t, e));
        v() ? (r.current.currentTime = n) : (i.current.t = n);
      },
      toggle: () => {
        if (v()) {
          let e = r.current;
          e.paused ? e.play().catch(() => {}) : e.pause();
        } else
          ((i.current.playing = !i.current.playing),
            (i.current.last = performance.now()));
      },
    })),
      (0, l.useEffect)(() => {
        r.current && (r.current.playbackRate = o);
      }, [o, e.mediaUrl]),
      (0, l.useEffect)(() => {
        let e = 0,
          t = 0,
          s = !1,
          c = (l) => {
            let u = a.current,
              d = n.current;
            if (d) {
              !v() &&
                i.current.playing &&
                ((i.current.t += ((l - i.current.last) / 1e3) * o),
                (i.current.last = l),
                i.current.t >= u.duration &&
                  ((i.current.t = u.duration), (i.current.playing = !1)));
              let e = d.getContext(`2d`),
                n = d.width,
                a = d.height,
                c = y();
              ((e.fillStyle = `#000`), e.fillRect(0, 0, n, a));
              let f = r.current;
              if (u.isVideo && f instanceof HTMLVideoElement && f.videoWidth) {
                let t =
                  u.fit === `cover`
                    ? Math.max(n / f.videoWidth, a / f.videoHeight)
                    : Math.min(n / f.videoWidth, a / f.videoHeight);
                e.drawImage(
                  f,
                  (n - f.videoWidth * t) / 2,
                  (a - f.videoHeight * t) / 2,
                  f.videoWidth * t,
                  f.videoHeight * t,
                );
              } else {
                let t = e.createLinearGradient(0, 0, n, a);
                (t.addColorStop(0, `#14142b`),
                  t.addColorStop(1, `#2a1740`),
                  (e.fillStyle = t),
                  e.fillRect(0, 0, n, a));
              }
              let qb = Dr(e, n, a, c, u.captions, u.style) || null;
              qBound.current = qb;
              let qo = qOv.current;
              if (qo) {
                if (qb && u.selectedId === qb.id && u.onTf) {
                  let bw = qb.w * qb.s + 28,
                    bh = qb.h * qb.s + 16;
                  ((qo.style.display = `block`),
                    (qo.style.left = ((qb.cx - bw / 2) / n) * 100 + `%`),
                    (qo.style.top = ((qb.cy - bh / 2) / a) * 100 + `%`),
                    (qo.style.width = (bw / n) * 100 + `%`),
                    (qo.style.height = (bh / a) * 100 + `%`),
                    (qo.style.transform = `rotate(${qb.rot}deg)`));
                } else qo.style.display = `none`;
              }
              let p = b();
              (p !== s && ((s = p), u.onPlaying(p)),
                (l - t > 70 || !p) && l - t > 70 && ((t = l), u.onTime(c)));
            }
            e = requestAnimationFrame(c);
          };
        return ((e = requestAnimationFrame(c)), () => cancelAnimationFrame(e));
      }, [o, c]));
    let x = e.mediaUrl
      ? e.isVideo
        ? (0, _.jsx)(`video`, {
            ref: (e) => {
              r.current = e;
            },
            src: e.mediaUrl,
            playsInline: !0,
            preload: `auto`,
            className: `hidden`,
            onEnded: () => {},
          })
        : (0, _.jsx)(`audio`, {
            ref: (e) => {
              r.current = e;
            },
            src: e.mediaUrl,
            preload: `auto`,
            className: `hidden`,
          })
      : null;
    return PH(
      `div`,
      { className: `pr-monitor` },
      x,
      PH(
        `div`,
        { ref: qStage, className: `pr-stage` },
        PH(
          `div`,
          { ref: qWrap, className: `pr-canvas-wrap`, style: { width: qW, height: qH }, onPointerDown: qDown, onPointerMove: qHover },
          PH(`canvas`, { ref: n, width: h, height: g, className: `pr-canvas`, role: `img`, "aria-label": `Caption preview. Click a caption to select it, drag to move it.` }),
          qSafe ? PH(`div`, { className: `pr-safe` }, PH(`div`, { className: `pr-safe-in` })) : null,
          PH(
            `div`,
            { ref: qOv, className: `pr-sel`, style: { display: `none` } },
            [`nw`, `ne`, `sw`, `se`, `w`, `e`].map((k) => PH(`span`, { key: k, className: `pr-h pr-h-` + k, "data-h": k })),
            PH(`span`, { className: `pr-rotline` }),
            PH(`span`, { className: `pr-h pr-rot`, "data-h": `rot` }),
          ),
        ),
      ),
      PH(
        `div`,
        { className: `pr-monitor-foot` },
        PH(`label`, { className: `pr-foot-l` }, `Speed`, PH(`select`, { className: `field`, value: o, onChange: (e) => s(Number(e.target.value)) }, [0.5, 0.75, 1, 1.25, 1.5, 2].map((e) => PH(`option`, { key: e, value: e }, e + `x`)))),
        PH(`button`, { className: `pr-tool` + (qSafe ? ` on` : ``), title: `Show safe margins`, "aria-label": `Safe margins`, onClick: () => qSetSafe(!qSafe) }, PI(`safe`)),
      ),
    );
  }),
  ci = () => Math.random().toString(36).slice(2, 10),
  li = `uh, um, umm, uhh, hmm, er, ah, matlab, yaani, yani, ya'ni, मतलब, यानी, يعني, مطلب`,
  ui = { wordsPerScreen: 4, maxChars: 32, pauseThreshold: 0.6 },
  di = {
    removeFillers: !1,
    fillers: li,
    stripPunctuation: !1,
    stripEmoji: !1,
    trimSilence: !1,
    maxSilence: 0.8,
  };
function fi(e) {
  return e.map((e) => ({
    id: ci(),
    text: e.text.trim(),
    start: e.start,
    end: e.end,
  }));
}
var pi = (e) => {
  ((e.start = e.words[0].start), (e.end = e.words[e.words.length - 1].end));
};
function mi(e, t) {
  let n = [],
    r = [],
    i = () => {
      if (!r.length) return;
      let e = { id: ci(), start: 0, end: 0, words: r };
      (pi(e), n.push(e), (r = []));
    },
    a = /[.!?۔؟।]$/;
  for (let n of e) {
    let e = r[r.length - 1],
      o = r.reduce((e, t) => e + t.text.length + 1, 0) + n.text.length;
    (e &&
      (n.start - e.end >= t.pauseThreshold ||
        r.length >= t.wordsPerScreen ||
        o > t.maxChars ||
        (a.test(e.text) && r.length >= 2)) &&
      i(),
      r.push(n));
  }
  return (i(), n);
}
var hi = (e) => e.flatMap((e) => e.words);
function gi(e, t) {
  return mi(hi(e), t);
}
var _i = /[\p{Extended_Pictographic}️‍]/gu,
  vi = /[.,!?;:"“”‘’()\[\]{}…،؛؟۔।\-–—*_~`]+/g;
function yi(e, t) {
  let n = new Set(
      t.fillers
        .split(/[,\n]/)
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean),
    ),
    r = (e) => e.toLowerCase().replace(vi, ``).trim(),
    i = [];
  for (let a of e) {
    let e = a.words.map((e) => ({ ...e }));
    if (
      (t.removeFillers && (e = e.filter((e) => !n.has(r(e.text)))),
      t.stripEmoji && e.forEach((e) => (e.text = e.text.replace(_i, ``))),
      t.stripPunctuation && e.forEach((e) => (e.text = e.text.replace(vi, ``))),
      (e = e.filter((e) => e.text.trim().length > 0)),
      !e.length)
    )
      continue;
    let o = { ...a, words: e };
    (pi(o), i.push(o));
  }
  if (t.trimSilence)
    for (let e = 0; e < i.length - 1; e++)
      i[e + 1].start - i[e].end > t.maxSilence &&
        (i[e].end = i[e].words[i[e].words.length - 1].end + 0.15);
  return i;
}
function bi(e, t, n) {
  let r = e.findIndex((e) => e.id === t);
  if (r < 0) return e;
  let i = e[r];
  if (n <= 0 || n >= i.words.length) return e;
  let a = { id: ci(), start: 0, end: 0, words: i.words.slice(0, n), tf: i.tf },
    o = { id: ci(), start: 0, end: 0, words: i.words.slice(n), tf: i.tf };
  return (pi(a), pi(o), [...e.slice(0, r), a, o, ...e.slice(r + 1)]);
}
function xi(e, t) {
  let n = e.findIndex((e) => e.id === t);
  if (n < 0 || n >= e.length - 1) return e;
  let r = {
    id: ci(),
    start: 0,
    end: 0,
    words: [...e[n].words, ...e[n + 1].words],
    tf: e[n].tf,
  };
  return (pi(r), [...e.slice(0, n), r, ...e.slice(n + 2)]);
}
var Si = (e) => e.words.map((e) => e.text).join(` `);
function Ci(e, t, n = 0) {
  let r = Math.max(t, n - e.start);
  return {
    ...e,
    start: e.start + r,
    end: e.end + r,
    words: e.words.map((e) => ({ ...e, start: e.start + r, end: e.end + r })),
  };
}
function wi(e, t, n) {
  let r = e.start,
    i = e.end,
    a = Math.max(1e-4, i - r),
    o = t,
    s = Math.max(n, t + 0.1),
    c = (e) => o + ((e - r) / a) * (s - o);
  return {
    ...e,
    start: o,
    end: s,
    words: e.words.map((e) => ({ ...e, start: c(e.start), end: c(e.end) })),
  };
}
var Ti = (e, t = 2) => String(Math.floor(e)).padStart(t, `0`);
function Ei(e, t) {
  e = Math.max(0, e);
  let n = Math.floor(e / 3600),
    r = Math.floor((e % 3600) / 60),
    i = Math.floor(e % 60),
    a = Math.round((e - Math.floor(e)) * 1e3),
    o = a === 1e3;
  return `${Ti(n)}:${Ti(r)}:${Ti(o ? i + 1 : i)}${t}${Ti(o ? 0 : a, 3)}`;
}
function Di(e) {
  return e.map(
    (e, t) => `${t + 1}\n${Ei(e.start, `,`)} --> ${Ei(e.end, `,`)}\n${Si(e)}\n`,
  ).join(`
`);
}
function Oi(e) {
  return (
    `WEBVTT

` +
    e.map((e) => `${Ei(e.start, `.`)} --> ${Ei(e.end, `.`)}\n${Si(e)}\n`).join(`
`)
  );
}
function ki(e) {
  return e.map(Si).join(`
`);
}
var Ai = (e) =>
  `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, `0`)}`;
var PH = (tag, props, ...kids) =>
  (0, _.jsx)(tag, kids.length ? { ...props, children: kids.length === 1 ? kids[0] : kids } : { ...props });
var prTc = (e) => {
  e = Math.max(0, e || 0);
  let f = Math.floor((e % 1) * 30);
  return [Math.floor(e / 3600), Math.floor(e / 60) % 60, Math.floor(e) % 60, f]
    .map((v) => String(v).padStart(2, `0`))
    .join(`:`);
};
var prIcons = {
  select: `M3 1.5l9 7-4 .8 2.4 4.6-1.9 1-2.4-4.6L3 13.5z`,
  razor: `M7 1h2v14H7z M2 4l4 2.2v3.6L2 12z M14 4l-4 2.2v3.6L14 12z`,
  undo: `M6 3L2 7l4 4V8.2c3.5-.4 5.8.7 7 4.3.2-4.6-2.6-7-7-7.3z`,
  redo: `M10 3l4 4-4 4V8.2C6.5 7.8 4.2 8.9 3 12.5c-.2-4.6 2.6-7 7-7.3z`,
  play: `M4 2l10 6-10 6z`,
  pause: `M3 2h3.5v12H3z M9.5 2H13v12H9.5z`,
  goStart: `M2 2h2v12H2z M14 2v12L5 8z`,
  stepBack: `M12 2v12L4 8z`,
  stepFwd: `M4 2v12l8-6z`,
  goEnd: `M12 2h2v12h-2z M2 2l9 6-9 6z`,
  minus: `M3 7h10v2H3z`,
  plus: `M7 3h2v4h4v2H9v4H7V9H3V7h4z`,
  safe: `M1.5 2.5h13v11h-13z M3.5 4.5v7h9v-7z`,
  captions: `M2 3h12v2H2z M2 7h12v2H2z M2 11h8v2H2z`,
  style: `M8 1a7 7 0 100 14c1.2 0 1.6-.8 1.2-1.6-.5-1 .1-2 1.3-2H12a3 3 0 003-3C15 4 12 1 8 1z M4.5 8a1 1 0 110-2 1 1 0 010 2z M7 5a1 1 0 110-2 1 1 0 010 2z M10.5 5.5a1 1 0 110-2 1 1 0 010 2z`,
  animate: `M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6z`,
  cleanup: `M2 13.5L10 5.5l1.5 1.5-8 8z M11 1l.8 1.7 1.7.8-1.7.8L11 6l-.8-1.7L8.5 3.5l1.7-.8z`,
  exportI: `M8 1.5l4 4H9v5H7v-5H4z M2 12h12v2H2z`,
};
var PI = (name) =>
  PH(
    `svg`,
    {
      viewBox: `0 0 16 16`,
      width: 14,
      height: 14,
      fill: `currentColor`,
      "aria-hidden": !0,
    },
    PH(`path`, { d: prIcons[name], fillRule: `evenodd` }),
  );
var prSetTf = (caps, id, patch) =>
  caps.map((k) => (k.id === id ? { ...k, tf: { ...(k.tf || {}), ...patch } } : k));
var prRound = (v, d = 1) => Math.round(v * 10 ** d) / 10 ** d;

function PrNum({ label, value, min, max, step = 1, unit = ``, digits = 0, onChange, onStart, title }) {
  let started = (0, l.useRef)(false),
    begin = () => {
      if (!started.current) {
        started.current = true;
        onStart && onStart();
      }
    },
    end = () => {
      started.current = false;
    },
    clamp = (v) => Math.max(min, Math.min(max, v)),
    down = (ev) => {
      ev.preventDefault();
      let x0 = ev.clientX,
        v0 = value,
        mv = (e2) => {
          begin();
          let k = e2.shiftKey ? 0.1 : 1;
          onChange(prRound(clamp(v0 + (e2.clientX - x0) * step * k), digits));
        },
        up = () => {
          end();
          window.removeEventListener(`pointermove`, mv);
          window.removeEventListener(`pointerup`, up);
        };
      window.addEventListener(`pointermove`, mv);
      window.addEventListener(`pointerup`, up);
    };
  return PH(
    `label`,
    { className: `pr-num`, title: title || `Drag the label to scrub, or type a value` },
    PH(`span`, { className: `pr-num-l`, onPointerDown: down }, label),
    PH(`input`, {
      type: `number`,
      className: `pr-num-in`,
      value: prRound(value, digits),
      min,
      max,
      step,
      onChange: (e) => {
        let v = Number(e.target.value);
        if (e.target.value !== `` && !isNaN(v)) {
          begin();
          onChange(clamp(v));
        }
      },
      onBlur: end,
    }),
    unit ? PH(`span`, { className: `pr-num-u` }, unit) : null,
  );
}

function PrRow({ label, children }) {
  return PH(`div`, { className: `pr-row` }, PH(`span`, { className: `pr-row-l` }, label), PH(`div`, { className: `pr-row-c` }, children));
}
function PrSec({ title, open = !0, children }) {
  return PH(`details`, { className: `pr-sec`, open }, PH(`summary`, null, title), PH(`div`, { className: `pr-sec-b` }, children));
}
function PrColor({ value, onChange, label }) {
  return PH(`input`, {
    type: `color`,
    className: `pr-color`,
    "aria-label": label,
    value: /^#[0-9a-f]{6}$/i.test(value) ? value : `#ffffff`,
    onChange: (e) => onChange(e.target.value),
  });
}

function PrEdit({ captions: caps, selectedId: sid, style: st, setStyle: setSt, selWord: sw, onSelWord: setSw, onCommit: commit, onLive: live, onCheckpoint: chk, onSeekCap: seekCap }) {
  let cap = caps.find((k) => k.id === sid),
    tf = (cap && cap.tf) || {},
    S = (p) => setSt({ ...st, ...p }),
    setTf = (p) => cap && live(prSetTf(caps, cap.id, p)),
    word = cap && sw && sw.capId === cap.id ? cap.words.find((w) => w.id === sw.wordId) : void 0,
    wordPatch = (p) => word && live(caps.map((k) => (k.id === cap.id ? { ...k, words: k.words.map((w) => (w.id === word.id ? { ...w, ...p } : w)) } : k))),
    fontList = ra.includes(st.font) ? ra : [st.font, ...ra],
    ex = tf.x ?? st.posX ?? 50,
    ey = tf.y ?? st.position * 100,
    es = (tf.s ?? 1) * 100,
    er = tf.r ?? 0,
    ew = tf.w ?? st.maxWidth;
  return PH(
    `div`,
    { className: `pr-edit` },
    cap
      ? PH(`div`, { className: `pr-selcap`, title: Si(cap) }, PH(`span`, { className: `pr-badge` }, `Caption`), PH(`span`, { className: `pr-selcap-t`, dir: qn(Si(cap)) }, Si(cap)))
      : PH(`p`, { className: `pr-hint` }, `Select a caption in the list, on the timeline or by clicking it in the Program monitor. Then drag it to move, use the corner handles to resize and the top handle to rotate.`),
    PH(
      PrSec,
      { title: `Transform (selected caption)` },
      PH(`div`, { className: `pr-grid2` },
        PH(PrNum, { label: `X`, value: ex, min: -50, max: 150, step: 0.5, unit: `%`, digits: 1, onStart: chk, onChange: (v) => setTf({ x: v }) }),
        PH(PrNum, { label: `Y`, value: ey, min: -50, max: 150, step: 0.5, unit: `%`, digits: 1, onStart: chk, onChange: (v) => setTf({ y: v }) }),
        PH(PrNum, { label: `Scale`, value: es, min: 10, max: 600, step: 1, unit: `%`, onStart: chk, onChange: (v) => setTf({ s: v / 100 }) }),
        PH(PrNum, { label: `Rotation`, value: er, min: -180, max: 180, step: 1, unit: `°`, onStart: chk, onChange: (v) => setTf({ r: v }) }),
        PH(PrNum, { label: `Width`, value: ew, min: 12, max: 100, step: 1, unit: `%`, onStart: chk, onChange: (v) => setTf({ w: v }), title: `Wrap width of the text box` }),
      ),
      PH(`div`, { className: `pr-btns` },
        PH(`button`, { className: `btn btn-sm`, disabled: !cap, onClick: () => { chk(); setTf({ x: 50 }); } }, `Center X`),
        PH(`button`, { className: `btn btn-sm`, disabled: !cap, onClick: () => { chk(); setTf({ y: 50 }); } }, `Center Y`),
        PH(`button`, { className: `btn btn-sm`, disabled: !cap || !cap.tf, onClick: () => commit(caps.map((k) => { if (k.id !== cap.id) return k; let { tf: _t, ...r } = k; return r; })) }, `Reset`),
        PH(`button`, { className: `btn btn-sm`, disabled: !cap || !cap.tf, onClick: () => commit(caps.map((k) => ({ ...k, tf: { ...cap.tf } }))) }, `Apply to all captions`),
      ),
    ),
    PH(
      PrSec,
      { title: `Words in this caption` },
      cap
        ? PH(`div`, { className: `pr-chips` }, cap.words.map((w) => PH(`button`, { key: w.id, className: `pr-chip` + (word && word.id === w.id ? ` on` : ``), onClick: () => setSw({ capId: cap.id, wordId: w.id }) }, w.text)))
        : PH(`p`, { className: `pr-hint` }, `No caption selected.`),
      word
        ? PH(`div`, { className: `pr-wordbox` },
            PH(`div`, { className: `pr-grid2` },
              PH(PrNum, { label: `Size`, value: (word.sz ?? 1) * 100, min: 30, max: 400, step: 1, unit: `%`, onStart: chk, onChange: (v) => wordPatch({ sz: v / 100 }) }),
              PH(`div`, { className: `pr-colorbox` }, PH(`span`, { className: `pr-num-l` }, `Colour`), PrColor({ value: word.color || st.textColor, label: `Word colour`, onChange: (v) => { chk(); wordPatch({ color: v }); } }), PH(`button`, { className: `btn btn-sm`, disabled: !word.color, onClick: () => commit(Pi(caps, cap.id, word.id, void 0)) }, `Reset`)),
            ),
            PH(`div`, { className: `pr-seg` },
              [[void 0, `Auto`], [`key`, `Big`], [`normal`, `Medium`], [`filler`, `Small`]].map(([r, t]) => PH(`button`, { key: t, className: `pr-segb` + (word.role === r ? ` on` : ``), onClick: () => commit(Fi(caps, cap.id, word.id, r)), title: st.roleMode === `off` ? `Turn on Word emphasis in the Style tab for this to take effect` : t }, t)),
            ),
            PH(`div`, { className: `pr-btns` }, PH(`button`, { className: `btn btn-sm`, disabled: word.sz == null, onClick: () => commit(caps.map((k) => (k.id === cap.id ? { ...k, words: k.words.map((w) => { if (w.id !== word.id) return w; let { sz: _z, ...r } = w; return r; }) } : k))) }, `Reset word size`)),
          )
        : cap
          ? PH(`p`, { className: `pr-hint` }, `Pick a word to change its size, colour or emphasis.`)
          : null,
    ),
    PH(
      PrSec,
      { title: `Text (all captions)` },
      PrRow({ label: `Font`, children: PH(`select`, { className: `field`, value: st.font, onChange: (e) => S({ font: e.target.value }) }, fontList.map((f2) => PH(`option`, { key: f2, value: f2 }, f2))) }),
      PH(`div`, { className: `pr-grid2` },
        PH(PrNum, { label: `Size`, value: st.fontSize, min: 2, max: 18, step: 0.1, digits: 1, unit: `%`, onChange: (v) => S({ fontSize: v }) }),
        PH(PrNum, { label: `Weight`, value: st.fontWeight, min: 400, max: 800, step: 100, onChange: (v) => S({ fontWeight: v }) }),
        PH(PrNum, { label: `Line`, value: st.lineHeight, min: 0.8, max: 2.2, step: 0.05, digits: 2, onChange: (v) => S({ lineHeight: v }), title: `Line spacing` }),
        PH(PrNum, { label: `Track`, value: st.tracking, min: -0.05, max: 0.5, step: 0.01, digits: 2, onChange: (v) => S({ tracking: v }), title: `Letter spacing` }),
        PH(PrNum, { label: `Gap`, value: st.wordGap ?? 1, min: 0.5, max: 5, step: 0.1, digits: 1, onChange: (v) => S({ wordGap: v }), title: `Space between words` }),
      ),
      PrRow({ label: `Align`, children: PH(`div`, { className: `pr-seg` }, [[`left`, `Left`], [`center`, `Center`], [`right`, `Right`], [`justify`, `Justify`]].map(([v, t]) => PH(`button`, { key: v, className: `pr-segb` + (st.align === v ? ` on` : ``), onClick: () => S({ align: v }) }, t))) }),
      PrRow({ label: `Case`, children: PH(`div`, { className: `pr-seg` }, PH(`button`, { className: `pr-segb` + (st.uppercase ? ` on` : ``), onClick: () => S({ uppercase: !st.uppercase }) }, `AA`), PH(`button`, { className: `pr-segb` + (st.italic ? ` on` : ``), onClick: () => S({ italic: !st.italic }), style: { fontStyle: `italic` } }, `I`)) }),
    ),
    PH(
      PrSec,
      { title: `Appearance (all captions)` },
      PrRow({ label: `Fill`, children: PrColor({ value: st.textColor, label: `Text colour`, onChange: (v) => S({ textColor: v }) }) }),
      PrRow({ label: `Active word`, children: PrColor({ value: st.highlightColor, label: `Highlight colour`, onChange: (v) => S({ highlightColor: v }) }) }),
      PrRow({ label: `Stroke`, children: [PrColor({ value: st.strokeColor, label: `Stroke colour`, onChange: (v) => S({ strokeColor: v }) }), PH(PrNum, { label: `W`, value: st.strokeWidth, min: 0, max: 40, step: 1, onChange: (v) => S({ strokeWidth: v }) })] }),
      PrRow({ label: `Shadow`, children: [PrColor({ value: st.shadowColor, label: `Shadow colour`, onChange: (v) => S({ shadowColor: v }) }), PH(PrNum, { label: `Blur`, value: st.shadowBlur, min: 0, max: 40, step: 1, onChange: (v) => S({ shadowBlur: v }) })] }),
      PrRow({ label: `Background`, children: [PrColor({ value: st.bgColor, label: `Background colour`, onChange: (v) => S({ bgColor: v }) }), PH(PrNum, { label: `Op`, value: Math.round(st.bgOpacity * 100), min: 0, max: 100, step: 1, unit: `%`, onChange: (v) => S({ bgOpacity: v / 100, boxMode: v > 0 && st.boxMode === `none` ? `box` : st.boxMode }) })] }),
      PrRow({ label: `Shape`, children: PH(`select`, { className: `field`, value: st.boxMode, onChange: (e) => S({ boxMode: e.target.value }) }, [[`none`, `None`], [`box`, `One box`], [`bubble`, `Bubble per line`], [`glass`, `Glass`]].map(([v, t]) => PH(`option`, { key: v, value: v }, t))) }),
    ),
    PH(
      PrSec,
      { title: `Default position (all captions)`, open: !1 },
      PH(`div`, { className: `pr-grid2` },
        PH(PrNum, { label: `X`, value: st.posX ?? 50, min: 0, max: 100, step: 0.5, unit: `%`, digits: 1, onChange: (v) => S({ posX: v }) }),
        PH(PrNum, { label: `Y`, value: st.position * 100, min: 5, max: 95, step: 0.5, unit: `%`, digits: 1, onChange: (v) => S({ position: v / 100 }) }),
      ),
      PH(`p`, { className: `pr-hint` }, `Captions you move on the monitor keep their own position. Use Reset to send one back to this default.`),
    ),
  );
}

function ji({
  captions: e,
  duration: t,
  time: n,
  selectedId: r,
  samples: i,
  tool: tl,
  onTool: setTool,
  onSelect: a,
  onSeek: o,
  onLive: s,
  onCheckpoint: c,
  onSplitAt: spl,
  onUndo: undo,
  onRedo: redo,
  canUndo: canU,
  canRedo: canR,
}) {
  let [u, d] = (0, l.useState)(80),
    f = (0, l.useRef)(null),
    p = (0, l.useRef)(null),
    inner = (0, l.useRef)(null),
    m = Math.max(600, Math.ceil(t * u) + 40),
    h = (0, l.useRef)(null),
    g = (0, l.useRef)(e);
  g.current = e;
  let v = (0, l.useMemo)(() => {
    if (!i) return null;
    let e = Math.min(4e3, Math.max(200, Math.ceil(t * 20))),
      n = Math.max(1, Math.floor(i.length / e)),
      r = new Float32Array(e);
    for (let t = 0; t < e; t++) {
      let e = 0,
        a = t * n,
        o = Math.min(i.length, a + n);
      for (let t = a; t < o; t += 8) {
        let n = Math.abs(i[t]);
        n > e && (e = n);
      }
      r[t] = e;
    }
    return r;
  }, [i, t]);
  ((0, l.useEffect)(() => {
    let e = p.current;
    if (!e || !v) return;
    let n = Math.min(3600, Math.max(1, Math.round(m))),
      r = n / m;
    ((e.width = n), (e.height = 48));
    let i = e.getContext(`2d`);
    if (!i) return;
    (i.clearRect(0, 0, e.width, e.height),
      (i.fillStyle = `#7fd1ae`),
      (i.globalAlpha = 0.85));
    let a = ((t * u) / v.length) * r;
    for (let e = 0; e < v.length; e++) {
      let t = Math.max(1, v[e] * 44);
      i.fillRect(e * a, 24 - t / 2, Math.max(1, a - 0.5), t);
    }
  }, [v, m, u, t]),
    (0, l.useEffect)(() => {
      let e = f.current;
      if (!e) return;
      let t = n * u;
      (t < e.scrollLeft + 20 || t > e.scrollLeft + e.clientWidth - 60) &&
        (e.scrollLeft = Math.max(0, t - e.clientWidth / 3));
    }, [n, u]));
  let y = (e) => {
      let n = h.current;
      if (!n) return;
      let r = (e.clientX - n.startX) / u,
        i = g.current,
        a = i.findIndex((e) => e.id === n.id);
      if (a < 0) return;
      let o = a > 0 ? i[a - 1].end : 0,
        c = a < i.length - 1 ? i[a + 1].start : t,
        l;
      if (n.mode === `move`) {
        let e = n.orig.end - n.orig.start,
          t = Math.min(Math.max(o, n.orig.start + r), c - e);
        l = Ci(n.orig, t - n.orig.start);
      } else if (n.mode === `l`) {
        let e = Math.min(Math.max(o, n.orig.start + r), n.orig.end - 0.1);
        l = wi(n.orig, e, n.orig.end);
      } else {
        let e = Math.max(Math.min(c, n.orig.end + r), n.orig.start + 0.1);
        l = wi(n.orig, n.orig.start, e);
      }
      s(i.map((e, t) => (t === a ? l : e)));
    },
    b = () => {
      ((h.current = null),
        window.removeEventListener(`pointermove`, y),
        window.removeEventListener(`pointerup`, b));
    },
    x = (e, t, n) => {
      (e.stopPropagation(),
        a(t.id),
        c(),
        (h.current = { id: t.id, mode: n, startX: e.clientX, orig: t }),
        window.addEventListener(`pointermove`, y),
        window.addEventListener(`pointerup`, b));
    };
  (0, l.useEffect)(
    () => () => {
      (window.removeEventListener(`pointermove`, y),
        window.removeEventListener(`pointerup`, b));
    },
    [],
  );
  let scrub = (ev) => {
      let rc = inner.current.getBoundingClientRect();
      o(Math.max(0, Math.min(t, (ev.clientX - rc.left) / u)));
    },
    startScrub = (ev) => {
      scrub(ev);
      let mv = (x2) => scrub(x2),
        up = () => {
          window.removeEventListener(`pointermove`, mv);
          window.removeEventListener(`pointerup`, up);
        };
      window.addEventListener(`pointermove`, mv);
      window.addEventListener(`pointerup`, up);
    },
    razor = (ev, cap) => {
      ev.stopPropagation();
      let rc = inner.current.getBoundingClientRect();
      spl(cap.id, (ev.clientX - rc.left) / u);
    },
    fit = () => {
      let w = f.current ? f.current.clientWidth - 30 : 600;
      d(Math.max(20, Math.min(300, w / Math.max(1, t))));
    },
    tick = u >= 120 ? 1 : u >= 50 ? 2 : u >= 25 ? 5 : 10,
    ticks = [];
  for (let e = 0; e <= t; e += tick) ticks.push(e);
  return PH(
    `div`,
    { className: `pr-tl` },
    PH(
      `div`,
      { className: `pr-tl-bar` },
      PH(`span`, { className: `pr-tc`, title: `Playhead position (hours:minutes:seconds:frames)` }, prTc(n)),
      PH(`span`, { className: `pr-sep` }),
      PH(`button`, { className: `pr-tool` + (tl === `v` ? ` on` : ``), title: `Selection tool (V)`, "aria-label": `Selection tool`, onClick: () => setTool(`v`) }, PI(`select`)),
      PH(`button`, { className: `pr-tool` + (tl === `c` ? ` on` : ``), title: `Razor tool (C): click a caption to cut it`, "aria-label": `Razor tool`, onClick: () => setTool(`c`) }, PI(`razor`)),
      PH(`span`, { className: `pr-sep` }),
      PH(`button`, { className: `pr-tool`, disabled: !canU, title: `Undo (Ctrl+Z)`, "aria-label": `Undo`, onClick: undo }, PI(`undo`)),
      PH(`button`, { className: `pr-tool`, disabled: !canR, title: `Redo (Ctrl+Shift+Z)`, "aria-label": `Redo`, onClick: redo }, PI(`redo`)),
      PH(`span`, { className: `pr-grow` }),
      PH(`button`, { className: `pr-tool`, title: `Zoom out`, "aria-label": `Zoom out`, onClick: () => d(Math.max(20, u - 20)) }, PI(`minus`)),
      PH(`input`, { type: `range`, min: 20, max: 300, value: u, onChange: (e) => d(Number(e.target.value)), className: `pr-zoom`, "aria-label": `Timeline zoom` }),
      PH(`button`, { className: `pr-tool`, title: `Zoom in`, "aria-label": `Zoom in`, onClick: () => d(Math.min(300, u + 20)) }, PI(`plus`)),
      PH(`button`, { className: `pr-tool pr-tool-t`, title: `Fit the whole sequence`, onClick: fit }, `Fit`),
    ),
    PH(
      `div`,
      { className: `pr-tl-body` },
      PH(
        `div`,
        { className: `pr-tl-heads` },
        PH(`div`, { className: `pr-ruler-h` }, prTc(t)),
        PH(`div`, { className: `pr-track-h pr-h-c` }, PH(`b`, null, `C1`), PH(`span`, null, `Captions`)),
        PH(`div`, { className: `pr-track-h pr-h-a` }, PH(`b`, null, `A1`), PH(`span`, null, `Audio`)),
      ),
      PH(
        `div`,
        { ref: f, className: `pr-tl-scroll scroll-thin` },
        PH(
          `div`,
          { ref: inner, className: `pr-tl-inner`, style: { width: m }, onPointerDown: startScrub },
          PH(
            `div`,
            { className: `pr-ruler`, style: { backgroundSize: `${(tick * u) / 5}px 6px` } },
            ticks.map((e) => PH(`span`, { key: e, className: `pr-tick`, style: { left: e * u } }, prTc(e))),
          ),
          PH(
            `div`,
            { className: `pr-row-c1` },
            e.map((k) => {
              let sel = k.id === r,
                txt = Si(k);
              return PH(
                `div`,
                {
                  key: k.id,
                  className: `pr-clip` + (sel ? ` sel` : ``) + (tl === `c` ? ` razor` : ``),
                  style: { left: k.start * u, width: Math.max(8, (k.end - k.start) * u) },
                  onPointerDown: (ev) => (tl === `c` ? razor(ev, k) : x(ev, k, `move`)),
                  role: `button`,
                  tabIndex: 0,
                  "aria-label": `Caption ${txt}`,
                  onKeyDown: (ev) => {
                    ev.key === `Enter` && a(k.id);
                  },
                },
                k.words.slice(1).map((w) => PH(`span`, { key: w.id, className: `pr-wt`, style: { left: (w.start - k.start) * u } })),
                PH(`span`, { className: `pr-clip-t`, dir: qn(txt) }, PH(`i`, null, `fx`), txt),
                PH(`span`, { className: `pr-trim pr-trim-l`, onPointerDown: (ev) => (tl === `c` ? razor(ev, k) : x(ev, k, `l`)) }),
                PH(`span`, { className: `pr-trim pr-trim-r`, onPointerDown: (ev) => (tl === `c` ? razor(ev, k) : x(ev, k, `r`)) }),
              );
            }),
          ),
          PH(`div`, { className: `pr-row-a1` }, PH(`canvas`, { ref: p, style: { height: 48, width: m }, "aria-hidden": !0 })),
          PH(`div`, { className: `pr-ph`, style: { left: n * u } }, PH(`span`, { className: `pr-ph-head` })),
        ),
      ),
    ),
  );
}

var Mi = (e, t, n) => e.map((e) => (e.id === t ? n(e) : e));
function Ni(e, t, n, r) {
  return Mi(e, t, (e) => ({
    ...e,
    words: e.words.map((e) => (e.id === n ? { ...e, text: r } : e)),
  }));
}
function Pi(e, t, n, r) {
  return Mi(e, t, (e) => ({
    ...e,
    words: e.words.map((e) => (e.id === n ? { ...e, color: r } : e)),
  }));
}
function Fi(e, t, n, r) {
  return Mi(e, t, (e) => ({
    ...e,
    words: e.words.map((e) => (e.id === n ? { ...e, role: r } : e)),
  }));
}
function Ii(e, t, n) {
  let r = [];
  for (let i of e) {
    if (i.id !== t) {
      r.push(i);
      continue;
    }
    let e = i.words.filter((e) => e.id !== n);
    e.length &&
      r.push({ ...i, start: e[0].start, end: e[e.length - 1].end, words: e });
  }
  return r;
}
function Li(e, t, n, r, i) {
  return Mi(e, t, (e) => {
    let t = e.words.map((t, a) => {
      if (t.id !== n) return t;
      let o = t.start,
        s = t.end;
      ((r === `start` || r === `both`) && (o += i),
        (r === `end` || r === `both`) && (s += i));
      let c = a > 0 ? e.words[a - 1].start : 0;
      return (
        (o = Math.max(c, o)),
        (s = Math.max(o + 0.02, s)),
        { ...t, start: o, end: s }
      );
    });
    return {
      ...e,
      start: Math.min(e.start, t[0].start),
      end: Math.max(e.end, t[t.length - 1].end),
      words: t,
    };
  });
}
var Ri = (e) => Math.round(e * 1e3) / 1e3;
function zi(e, t, n) {
  let r = e.findIndex((e) => e.id === t);
  if (r < 0) return e;
  let i = Ci(e[r], n, 0);
  return i.start === e[r].start ? e : e.map((e, t) => (t === r ? i : e));
}
var Bi = 0.01;
function Vi({
  captions: e,
  time: t,
  selectedId: n,
  selWord: r,
  onSelect: i,
  onSelWord: a,
  onChange: o,
  onSeek: s,
}) {
  var c;
  let u = (0, l.useRef)({}),
    d = (c = e.find((e) => t >= e.start && t <= e.end)) == null ? void 0 : c.id;
  return (
    (0, l.useEffect)(() => {
      let el = n && u.current[n];
      if (el) {
        let box = el.closest(`.pr-pbody`) || el.parentElement;
        if (box) {
          let a1 = el.getBoundingClientRect(),
            b1 = box.getBoundingClientRect();
          if (a1.top < b1.top) box.scrollTo({ top: box.scrollTop + a1.top - b1.top - 8, behavior: `smooth` });
          else if (a1.bottom > b1.bottom) box.scrollTo({ top: box.scrollTop + a1.bottom - b1.bottom + 8, behavior: `smooth` });
        }
      }
    }, [n]),
    (0, _.jsxs)(`div`, {
      className: `space-y-2`,
      role: `list`,
      children: [
        e.length === 0 &&
          (0, _.jsx)(`p`, {
            className: `text-sm text-mute`,
            children: `No captions yet.`,
          }),
        e.map((c, l) => {
          let f = c.id === n;
          return (0, _.jsxs)(
            `div`,
            {
              role: `listitem`,
              ref: (e) => {
                u.current[c.id] = e;
              },
              className: `rounded-xl border p-2.5 ${f ? `border-accent bg-accent/10` : `border-line bg-panel2`} ${c.id === d ? `ring-1 ring-violet` : ``}`,
              onClick: () => i(c.id),
              children: [
                (0, _.jsxs)(`div`, {
                  className: `mb-1.5 flex flex-wrap items-center gap-1.5 text-xs text-mute`,
                  children: [
                    (0, _.jsxs)(`button`, {
                      className: `btn btn-sm`,
                      onClick: (e) => {
                        (e.stopPropagation(), s(c.start + 0.03), i(c.id));
                      },
                      title: `Jump to this caption`,
                      children: [`▶ `, l + 1],
                    }),
                    (0, _.jsx)(`input`, {
                      "aria-label": `Start time (seconds)`,
                      type: `number`,
                      step: 0.01,
                      min: 0,
                      className: `field !w-[5.2rem] !py-0.5`,
                      value: Ri(c.start),
                      onChange: (t) => {
                        let n = Number(t.target.value);
                        !isNaN(n) &&
                          n < c.end &&
                          o(
                            Mi(e, c.id, (e) => ({
                              ...e,
                              start: n,
                              words: e.words.map((e, t) =>
                                t === 0 ? { ...e, start: Math.max(n, 0) } : e,
                              ),
                            })),
                          );
                      },
                    }),
                    (0, _.jsx)(`span`, { children: `→` }),
                    (0, _.jsx)(`input`, {
                      "aria-label": `End time (seconds)`,
                      type: `number`,
                      step: 0.01,
                      min: 0,
                      className: `field !w-[5.2rem] !py-0.5`,
                      value: Ri(c.end),
                      onChange: (t) => {
                        let n = Number(t.target.value);
                        !isNaN(n) &&
                          n > c.start &&
                          o(
                            Mi(e, c.id, (e) => ({
                              ...e,
                              end: n,
                              words: e.words.map((t, r) =>
                                r === e.words.length - 1 ? { ...t, end: n } : t,
                              ),
                            })),
                          );
                      },
                    }),
                    (0, _.jsx)(`span`, {
                      className: `ml-1`,
                      children: `shift`,
                    }),
                    (0, _.jsx)(`button`, {
                      className: `btn btn-sm`,
                      title: `Move caption 10 ms earlier (Alt+←)`,
                      onClick: (t) => {
                        (t.stopPropagation(), o(zi(e, c.id, -0.01)));
                      },
                      children: `−10ms`,
                    }),
                    (0, _.jsx)(`button`, {
                      className: `btn btn-sm`,
                      title: `Move caption 10 ms later (Alt+→)`,
                      onClick: (t) => {
                        (t.stopPropagation(), o(zi(e, c.id, Bi)));
                      },
                      children: `+10ms`,
                    }),
                  ],
                }),
                (0, _.jsx)(`div`, {
                  className: `flex flex-wrap items-center gap-x-0.5 gap-y-1`,
                  dir: qn(c.words.map((e) => e.text).join(` `)),
                  children: c.words.map((n, s) => {
                    let l = t >= n.start && t < n.end,
                      u = (r == null ? void 0 : r.wordId) === n.id;
                    return (0, _.jsx)(
                      `input`,
                      {
                        "aria-label": `Word ${s + 1}`,
                        className: `word-input ${l ? `active` : ``} ${u ? `!border-accent` : ``}`,
                        style: {
                          width: `${Math.max(2, Array.from(n.text).length * 0.62 + 1.2)}em`,
                          color: n.color,
                        },
                        dir: qn(n.text),
                        value: n.text,
                        onFocus: () => {
                          (i(c.id), a({ capId: c.id, wordId: n.id }));
                        },
                        onChange: (t) => o(Ni(e, c.id, n.id, t.target.value)),
                        onKeyDown: (t) => {
                          (t.key === `Enter` &&
                            (t.preventDefault(), o(bi(e, c.id, s + 1))),
                            t.key === `Backspace` &&
                              n.text === `` &&
                              (t.preventDefault(), o(Ii(e, c.id, n.id))));
                        },
                      },
                      n.id,
                    );
                  }),
                }),
                f &&
                  (r == null ? void 0 : r.capId) === c.id &&
                  (() => {
                    let t = c.words.find((e) => e.id === r.wordId);
                    return t
                      ? (0, _.jsxs)(`div`, {
                          className: `mt-2 flex flex-wrap items-center gap-1.5 border-t border-line pt-2 text-xs text-mute`,
                          children: [
                            (0, _.jsx)(`span`, {
                              className: `label`,
                              children: `Word`,
                            }),
                            (0, _.jsxs)(`span`, {
                              className: `tabular-nums`,
                              children: [Ri(t.start), `s → `, Ri(t.end), `s`],
                            }),
                            (0, _.jsx)(`button`, {
                              className: `btn btn-sm`,
                              onClick: () =>
                                o(Li(e, c.id, t.id, `start`, -0.01)),
                              children: `start −10ms`,
                            }),
                            (0, _.jsx)(`button`, {
                              className: `btn btn-sm`,
                              onClick: () => o(Li(e, c.id, t.id, `start`, Bi)),
                              children: `start +10ms`,
                            }),
                            (0, _.jsx)(`button`, {
                              className: `btn btn-sm`,
                              onClick: () => o(Li(e, c.id, t.id, `end`, -0.01)),
                              children: `end −10ms`,
                            }),
                            (0, _.jsx)(`button`, {
                              className: `btn btn-sm`,
                              onClick: () => o(Li(e, c.id, t.id, `end`, Bi)),
                              children: `end +10ms`,
                            }),
                            (0, _.jsx)(`button`, {
                              className: `btn btn-sm`,
                              onClick: () => o(Ii(e, c.id, t.id)),
                              children: `delete word`,
                            }),
                          ],
                        })
                      : null;
                  })(),
                (0, _.jsxs)(`div`, {
                  className: `mt-2 flex flex-wrap gap-1.5`,
                  children: [
                    (0, _.jsx)(`button`, {
                      className: `btn btn-sm`,
                      disabled:
                        !r ||
                        r.capId !== c.id ||
                        c.words.findIndex((e) => e.id === r.wordId) >=
                          c.words.length - 1,
                      title: `Split after the selected word (or press Enter inside a word)`,
                      onClick: () => {
                        if (!r) return;
                        let t = c.words.findIndex((e) => e.id === r.wordId);
                        o(bi(e, c.id, t + 1));
                      },
                      children: `Split after word`,
                    }),
                    (0, _.jsx)(`button`, {
                      className: `btn btn-sm`,
                      disabled: l >= e.length - 1,
                      onClick: () => o(xi(e, c.id)),
                      children: `Merge with next`,
                    }),
                    (0, _.jsx)(`button`, {
                      className: `btn btn-sm !text-danger`,
                      onClick: () => {
                        (o(e.filter((e) => e.id !== c.id)), a(null));
                      },
                      children: `Delete`,
                    }),
                  ],
                }),
              ],
            },
            c.id,
          );
        }),
      ],
    })
  );
}
var Hi = (e, t, n, r, i, a) => ({
    id: n,
    name: r,
    tab: e,
    cat: t,
    blurb: i,
    patch: a,
  }),
  B = (e, t, n, r, i) => Hi(`basic`, e, t, n, r, i),
  V = (e, t, n, r, i) => Hi(`dynamic`, e, t, n, r, { roleMode: `auto`, ...i }),
  Ui = (e, t, n, r, i) =>
    Hi(`word`, e, t, n, r, {
      reveal: `single`,
      roleMode: `off`,
      position: 0.5,
      activeMode: `none`,
      maxWidth: 90,
      ...i,
    }),
  Wi = [`#ffd23f`, `#ff7a00`],
  Gi = [`#fff1a8`, `#f5b800`, `#b36b00`],
  Ki = [
    B(
      `Clean`,
      `sunburst`,
      `Sunburst`,
      `White text, the spoken word turns yellow`,
      {
        fontWeight: 800,
        textColor: `#ffffff`,
        highlightColor: `#ffd23f`,
        strokeWidth: 14,
        shadowBlur: 8,
        shadowOffset: 6,
        animation: `pop`,
      },
    ),
    B(
      `Clean`,
      `clean-slate-pro`,
      `Clean Slate Pro`,
      `Quiet, minimal, easy on the eyes`,
      {
        font: `Inter`,
        fontWeight: 600,
        fontSize: 4.8,
        textColor: `#f6f6f6`,
        highlightColor: `#ffffff`,
        shadowBlur: 40,
        shadowOffset: 4,
        activeMode: `none`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(`Clean`, `whisper-white`, `Whisper White`, `Small, light, lower left`, {
      font: `Poppins`,
      fontWeight: 600,
      fontSize: 3.8,
      textColor: `#ffffff`,
      tracking: 0.01,
      shadowBlur: 24,
      shadowOffset: 2,
      align: `left`,
      position: 0.88,
      activeMode: `none`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(
      `Clean`,
      `studio-gray-pill`,
      `Studio Gray Pill`,
      `Soft gray box, white lettering`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.6,
        textColor: `#f5f5f7`,
        bgColor: `#3a3a3c`,
        bgOpacity: 0.88,
        boxMode: `box`,
        boxRadius: 28,
        activeMode: `none`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(`Clean`, `soft-glass`, `Soft Glass`, `Frosted glass capsule like iOS`, {
      font: `Poppins`,
      fontWeight: 600,
      fontSize: 4.8,
      textColor: `#ffffff`,
      bgColor: `#ffffff`,
      bgOpacity: 0.1,
      boxMode: `glass`,
      boxRadius: 70,
      shadowBlur: 10,
      shadowOffset: 2,
      activeMode: `colour`,
      highlightColor: `#ffe27a`,
      animation: `blur`,
      animationTarget: `line`,
      animationDuration: 0.3,
    }),
    B(`Clean`, `newsroom`, `Newsroom`, `Blue lower-third, bold capitals`, {
      font: `Montserrat`,
      fontWeight: 800,
      fontSize: 4.4,
      uppercase: !0,
      textColor: `#ffffff`,
      bgColor: `#0b3d91`,
      bgOpacity: 0.95,
      boxMode: `box`,
      boxRadius: 4,
      align: `left`,
      position: 0.86,
      highlightColor: `#ffd23f`,
      animation: `slide-right`,
      animationTarget: `line`,
    }),
    B(`Clean`, `tracked-caps`, `Tracked Caps`, `Tiny wide-spaced capitals`, {
      font: `Inter`,
      fontWeight: 600,
      fontSize: 3.6,
      uppercase: !0,
      tracking: 0.22,
      textColor: `#ffffff`,
      shadowBlur: 20,
      shadowOffset: 2,
      activeMode: `none`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(`Clean`, `paper-note`, `Paper Note`, `Typed note on a tilted paper`, {
      font: `Special Elite`,
      fontWeight: 400,
      fontSize: 4.8,
      textColor: `#2b2118`,
      bgColor: `#fff8e1`,
      bgOpacity: 0.97,
      boxMode: `box`,
      boxRadius: 6,
      tilt: -1.5,
      boxShadow: 18,
      activeMode: `none`,
      animation: `pop`,
      animationTarget: `line`,
    }),
    B(
      `Clean`,
      `serif-shadow`,
      `Serif Shadow`,
      `Warm serif with a soft shadow`,
      {
        font: `DM Serif Display`,
        fontWeight: 400,
        fontSize: 6.2,
        textColor: `#fff6e8`,
        shadowBlur: 24,
        shadowOffset: 6,
        highlightColor: `#ffcf70`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(`Viral`, `cash-flow`, `Cash Flow`, `Heavy capitals, yellow key colour`, {
      font: `Anton`,
      fontWeight: 400,
      fontSize: 8,
      uppercase: !0,
      textColor: `#ffffff`,
      highlightColor: `#ffd400`,
      strokeWidth: 16,
      shadowBlur: 0,
      shadowOffset: 8,
      animation: `pop`,
    }),
    B(`Viral`, `big-impact`, `Big Impact`, `Black outline, green pop`, {
      font: `Archivo Black`,
      fontWeight: 400,
      fontSize: 7,
      uppercase: !0,
      textColor: `#ffffff`,
      highlightColor: `#3df26b`,
      strokeWidth: 18,
      shadowBlur: 6,
      shadowOffset: 8,
      animation: `zoom`,
    }),
    B(`Viral`, `red-alert`, `Red Alert`, `Solid red block, yellow word`, {
      font: `Bebas Neue`,
      fontWeight: 400,
      fontSize: 8.5,
      uppercase: !0,
      textColor: `#ffffff`,
      bgColor: `#e11d2e`,
      bgOpacity: 0.96,
      boxMode: `box`,
      boxRadius: 6,
      highlightColor: `#ffe14d`,
      animation: `slide-left`,
      animationTarget: `line`,
    }),
    B(
      `Viral`,
      `mega-outline`,
      `Mega Outline`,
      `Double outline, hot pink word`,
      {
        font: `Bungee`,
        fontWeight: 400,
        fontSize: 6,
        textColor: `#ffffff`,
        strokeWidth: 12,
        strokeColor: `#111111`,
        outline2Width: 6,
        outline2Color: `#ffffff`,
        highlightColor: `#ff2d95`,
        shadowOffset: 8,
        animation: `pop`,
      },
    ),
    B(`Viral`, `yellow-bar`, `Yellow Bar`, `Yellow strip, black type`, {
      font: `Montserrat`,
      fontWeight: 800,
      fontSize: 5,
      uppercase: !0,
      textColor: `#111111`,
      bgColor: `#ffd400`,
      bgOpacity: 1,
      boxMode: `box`,
      boxRadius: 4,
      highlightColor: `#d6282f`,
      animation: `slide-up`,
      animationTarget: `line`,
    }),
    B(
      `Viral`,
      `underline-sweep`,
      `Underline Sweep`,
      `A line draws under each word`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 6,
        textColor: `#ffffff`,
        strokeWidth: 9,
        highlightColor: `#ffd23f`,
        activeMode: `underline`,
        animation: `fade`,
      },
    ),
    B(
      `Viral`,
      `outline-punch`,
      `Outline Punch`,
      `Condensed capitals, thick outline`,
      {
        font: `Bebas Neue`,
        fontWeight: 400,
        fontSize: 8,
        uppercase: !0,
        textColor: `#ffffff`,
        highlightColor: `#3df2a0`,
        strokeWidth: 22,
        activeMode: `scale`,
        animation: `zoom`,
      },
    ),
    B(`Viral`, `highlighter`, `Highlighter`, `Marker box follows the word`, {
      font: `Poppins`,
      fontWeight: 700,
      fontSize: 6,
      textColor: `#ffffff`,
      highlightColor: `#6c4dff`,
      highlightTextColor: `#ffffff`,
      strokeWidth: 8,
      activeMode: `box`,
      animation: `scale`,
    }),
    B(
      `Viral`,
      `banner-boxed`,
      `Boxed Banner`,
      `Solid colour block, high contrast`,
      {
        font: `Montserrat`,
        fontWeight: 800,
        fontSize: 5,
        uppercase: !0,
        textColor: `#ffffff`,
        highlightColor: `#ffe14d`,
        bgColor: `#d6282f`,
        bgOpacity: 0.95,
        boxMode: `box`,
        boxRadius: 6,
        animation: `slide-left`,
        animationTarget: `line`,
      },
    ),
    B(
      `Glossy`,
      `sunset-gloss`,
      `Sunset Gloss`,
      `Glossy yellow to orange, 3D edge`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 6.8,
        gradColors: Wi,
        glossy: !0,
        strokeWidth: 10,
        strokeColor: `#5a1d00`,
        extrude: 4,
        extrudeColor: `#b34700`,
        shadowBlur: 14,
        shadowOffset: 10,
        highlightColor: `#ffffff`,
        activeMode: `colour`,
        animation: `pop`,
        animationTarget: `line`,
      },
    ),
    B(`Glossy`, `golden-hour`, `Golden Hour`, `Molten gold serif italic`, {
      font: `Playfair Display`,
      fontWeight: 700,
      italic: !0,
      fontSize: 6.6,
      gradColors: Gi,
      strokeWidth: 7,
      strokeColor: `#3a2300`,
      shadowBlur: 14,
      shadowOffset: 8,
      highlightColor: `#ffffff`,
      activeMode: `none`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(
      `Glossy`,
      `orange-crush`,
      `Orange Crush`,
      `Juicy orange capitals, chunky edge`,
      {
        font: `Anton`,
        fontWeight: 400,
        fontSize: 8,
        uppercase: !0,
        gradColors: [`#ffb347`, `#ff5e00`],
        glossy: !0,
        strokeWidth: 14,
        strokeColor: `#2a0f00`,
        extrude: 5,
        extrudeColor: `#8a2a00`,
        highlightColor: `#fff27a`,
        animation: `pop`,
      },
    ),
    B(`Glossy`, `candy-glass`, `Candy Glass`, `Shiny pink bubble letters`, {
      font: `Fredoka`,
      fontWeight: 700,
      fontSize: 6.6,
      gradColors: [`#ff9ad5`, `#ff4fa3`],
      glossy: !0,
      strokeWidth: 12,
      strokeColor: `#7a1450`,
      shadowBlur: 10,
      shadowOffset: 8,
      highlightColor: `#fff27a`,
      animation: `bounce`,
    }),
    B(
      `Glossy`,
      `aurora-text`,
      `Aurora Text`,
      `Cyan, blue and pink northern lights`,
      {
        font: `Montserrat`,
        fontWeight: 800,
        fontSize: 6,
        gradColors: [`#7cf7ff`, `#7a8bff`, `#ff6bd6`],
        glow: !0,
        shadowColor: `#7a8bff`,
        shadowBlur: 36,
        highlightColor: `#ffffff`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(
      `Glossy`,
      `liquid-chrome`,
      `Liquid Chrome`,
      `Mirror metal with a dark edge`,
      {
        font: `Archivo Black`,
        fontWeight: 400,
        fontSize: 6.4,
        uppercase: !0,
        gradColors: [`#ffffff`, `#8f9bb3`],
        glossy: !0,
        strokeWidth: 10,
        strokeColor: `#1b2030`,
        extrude: 4,
        extrudeColor: `#0b0e18`,
        highlightColor: `#ffe27a`,
        animation: `zoom`,
      },
    ),
    B(`Glossy`, `gel-button`, `Gel Button`, `Orange gel pill with dark text`, {
      font: `Poppins`,
      fontWeight: 800,
      fontSize: 5.2,
      textColor: `#3a1a00`,
      boxMode: `bubble`,
      boxGrad: Wi,
      bgOpacity: 1,
      boxRadius: 70,
      boxShadow: 12,
      highlightColor: `#ffffff`,
      activeMode: `colour`,
      animation: `pop`,
      animationTarget: `line`,
    }),
    B(`Glossy`, `lava-flow`, `Lava Flow`, `Yellow to red heat`, {
      font: `Bebas Neue`,
      fontWeight: 400,
      fontSize: 9,
      uppercase: !0,
      gradColors: [`#fff200`, `#ff6a00`, `#d10000`],
      strokeWidth: 14,
      strokeColor: `#200000`,
      glow: !0,
      shadowColor: `#ff4500`,
      shadowBlur: 30,
      highlightColor: `#ffffff`,
      animation: `zoom`,
    }),
    B(`Glossy`, `peach-fizz`, `Peach Fizz`, `Soft peach gloss, brown edge`, {
      font: `Poppins`,
      fontWeight: 700,
      fontSize: 6,
      gradColors: [`#ffd9b0`, `#ff8f70`],
      glossy: !0,
      strokeWidth: 9,
      strokeColor: `#7a2a1a`,
      shadowBlur: 12,
      shadowOffset: 8,
      highlightColor: `#ffffff`,
      animation: `bounce`,
    }),
    B(`Glossy`, `mango-shine`, `Mango Shine`, `Mango gloss with a white halo`, {
      font: `Righteous`,
      fontWeight: 400,
      fontSize: 6.8,
      gradColors: [`#ffe66d`, `#ff9f1c`],
      glossy: !0,
      strokeWidth: 12,
      strokeColor: `#7a3a00`,
      outline2Width: 6,
      outline2Color: `#ffffff`,
      shadowBlur: 12,
      shadowOffset: 8,
      highlightColor: `#ffffff`,
      animation: `pop`,
    }),
    B(`Glossy`, `ios-sunrise`, `iOS Sunrise`, `Glass capsule, golden letters`, {
      font: `Poppins`,
      fontWeight: 700,
      fontSize: 5,
      gradColors: [`#fff3b0`, `#ffb62e`],
      bgColor: `#1a1206`,
      bgOpacity: 0.28,
      boxMode: `glass`,
      boxRadius: 70,
      highlightColor: `#ffffff`,
      activeMode: `colour`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(`Neon`, `neon`, `Cyan Tube`, `Glowing cyan and magenta tube`, {
      font: `Montserrat`,
      fontWeight: 800,
      textColor: `#e8fbff`,
      highlightColor: `#ff3df2`,
      shadowColor: `#22e4ff`,
      shadowBlur: 60,
      glow: !0,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(`Neon`, `magenta-pulse`, `Magenta Pulse`, `Pink glow, cyan word`, {
      font: `Poppins`,
      fontWeight: 800,
      textColor: `#fff0fb`,
      highlightColor: `#22e4ff`,
      shadowColor: `#ff2bd6`,
      shadowBlur: 55,
      glow: !0,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(`Neon`, `electric-lime`, `Electric Lime`, `Acid green light`, {
      font: `Space Grotesk`,
      fontWeight: 700,
      textColor: `#f4ffe0`,
      highlightColor: `#ffffff`,
      shadowColor: `#b6ff00`,
      shadowBlur: 50,
      glow: !0,
      animation: `pop`,
    }),
    B(`Neon`, `laser-red`, `Laser Red`, `Tall red neon capitals`, {
      font: `Bebas Neue`,
      fontWeight: 400,
      fontSize: 9,
      uppercase: !0,
      textColor: `#ffffff`,
      highlightColor: `#ffeb3b`,
      shadowColor: `#ff1744`,
      shadowBlur: 55,
      glow: !0,
      animation: `zoom`,
    }),
    B(`Neon`, `vapor-wave`, `Vapor Wave`, `Pink to cyan, purple haze`, {
      font: `Righteous`,
      fontWeight: 400,
      uppercase: !0,
      tracking: 0.06,
      gradColors: [`#ff71ce`, `#01cdfe`],
      shadowColor: `#b967ff`,
      shadowBlur: 40,
      glow: !0,
      highlightColor: `#fffb96`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(`Neon`, `cyber-glitch`, `Cyber Glitch`, `Red and cyan split, jitter`, {
      font: `Space Grotesk`,
      fontWeight: 700,
      uppercase: !0,
      textColor: `#ffffff`,
      highlightColor: `#ff2a55`,
      shadowColor: `#22e4ff`,
      shadowBlur: 20,
      animation: `glitch`,
      animationDuration: 0.3,
    }),
    B(`Neon`, `club-night`, `Club Night`, `Purple glow, shaking beat`, {
      font: `Bungee`,
      fontWeight: 400,
      fontSize: 5.6,
      textColor: `#ffffff`,
      highlightColor: `#ffe14d`,
      shadowColor: `#a020f0`,
      shadowBlur: 48,
      glow: !0,
      animation: `shake`,
      animationDuration: 0.35,
    }),
    B(`Neon`, `plasma-ball`, `Plasma Ball`, `Blue to magenta electric glow`, {
      font: `Righteous`,
      fontWeight: 400,
      fontSize: 6.4,
      gradColors: [`#00f5ff`, `#ff00e5`],
      shadowColor: `#7a5cff`,
      shadowBlur: 45,
      glow: !0,
      highlightColor: `#ffffff`,
      animation: `pop`,
    }),
    B(`Fun`, `comic-pop`, `Comic Pop`, `Comic capitals with a red 3D edge`, {
      font: `Bangers`,
      fontWeight: 400,
      fontSize: 8,
      uppercase: !0,
      textColor: `#ffffff`,
      strokeWidth: 16,
      strokeColor: `#111111`,
      extrude: 5,
      extrudeColor: `#e11d2e`,
      highlightColor: `#ffe14d`,
      animation: `pop`,
    }),
    B(`Fun`, `retro-vhs`, `Retro VHS`, `Italic with a hard red shadow`, {
      font: `Montserrat`,
      fontWeight: 800,
      italic: !0,
      textColor: `#f2f2f2`,
      shadowColor: `#ff2a55`,
      shadowBlur: 0,
      shadowOffset: 9,
      highlightColor: `#22e4ff`,
      animation: `glitch`,
      animationDuration: 0.25,
    }),
    B(
      `Fun`,
      `pixel-arcade`,
      `Pixel Arcade`,
      `Chunky pixel type on a dark bar`,
      {
        font: `Press Start 2P`,
        fontWeight: 400,
        fontSize: 3.6,
        uppercase: !0,
        textColor: `#ffffff`,
        bgColor: `#1a1a2e`,
        bgOpacity: 0.92,
        boxMode: `box`,
        boxRadius: 0,
        highlightColor: `#ffd23f`,
        reveal: `build`,
        animation: `none`,
        lineHeight: 1.6,
      },
    ),
    B(`Fun`, `graffiti`, `Graffiti`, `Marker lettering with white halo`, {
      font: `Permanent Marker`,
      fontWeight: 400,
      fontSize: 6.4,
      textColor: `#ffffff`,
      strokeWidth: 12,
      strokeColor: `#111111`,
      outline2Width: 6,
      outline2Color: `#ff3d81`,
      highlightColor: `#ffe14d`,
      tilt: -3,
      animation: `wiggle`,
    }),
    B(`Fun`, `cartoon-bounce`, `Cartoon Bounce`, `Round letters that jump`, {
      font: `Fredoka`,
      fontWeight: 700,
      fontSize: 6.4,
      textColor: `#ffffff`,
      strokeWidth: 16,
      strokeColor: `#2b2b6b`,
      extrude: 6,
      extrudeColor: `#2b2b6b`,
      highlightColor: `#ffd23f`,
      animation: `bounce`,
    }),
    B(`Fun`, `bubble`, `Bubble Pop`, `Rounded bubbles that pop in`, {
      font: `Poppins`,
      fontWeight: 700,
      textColor: `#2b1a4d`,
      highlightColor: `#ff6b9d`,
      highlightTextColor: `#ffffff`,
      bgColor: `#ffffff`,
      bgOpacity: 0.96,
      boxMode: `bubble`,
      boxRadius: 60,
      shadowBlur: 20,
      shadowOffset: 8,
      activeMode: `box`,
      animation: `pop`,
      animationTarget: `line`,
    }),
    B(`Fun`, `bubble-gum`, `Bubble Gum`, `Pink pill, white letters`, {
      font: `Fredoka`,
      fontWeight: 700,
      fontSize: 5.4,
      textColor: `#ffffff`,
      bgColor: `#ff7ab8`,
      bgOpacity: 1,
      boxMode: `bubble`,
      boxRadius: 70,
      boxBorderColor: `#ffffff`,
      boxBorderWidth: 4,
      boxShadow: 12,
      highlightColor: `#fff27a`,
      animation: `pop`,
      animationTarget: `line`,
    }),
    B(
      `Fun`,
      `sticker-pack`,
      `Sticker Pack`,
      `White sticker with a thick edge`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 5.4,
        textColor: `#111111`,
        bgColor: `#ffffff`,
        bgOpacity: 1,
        boxMode: `box`,
        boxRadius: 26,
        boxBorderColor: `#111111`,
        boxBorderWidth: 5,
        boxShadow: 22,
        tilt: -3,
        activeMode: `none`,
        animation: `pop`,
        animationTarget: `line`,
      },
    ),
    B(
      `Fun`,
      `doodle-underline`,
      `Doodle Underline`,
      `Handwriting with a drawn line`,
      {
        font: `Caveat`,
        fontWeight: 700,
        fontSize: 7.4,
        textColor: `#ffffff`,
        strokeWidth: 8,
        highlightColor: `#ffd23f`,
        activeMode: `underline`,
        animation: `fade`,
      },
    ),
    B(`Fun`, `tape-label`, `Tape Label`, `Yellow tape, handwritten black`, {
      font: `Caveat`,
      fontWeight: 700,
      fontSize: 6.4,
      textColor: `#111111`,
      bgColor: `#ffe600`,
      bgOpacity: 1,
      boxMode: `box`,
      boxRadius: 2,
      tilt: -2,
      boxShadow: 20,
      maxWidth: 74,
      position: 0.76,
      activeMode: `none`,
      animation: `pop`,
      animationTarget: `line`,
    }),
    B(`Fun`, `script-note`, `Script Note`, `Flowing script with a dark edge`, {
      font: `Pacifico`,
      fontWeight: 400,
      fontSize: 6,
      textColor: `#ffffff`,
      strokeWidth: 9,
      strokeColor: `#000000`,
      shadowBlur: 10,
      shadowOffset: 6,
      highlightColor: `#ffd23f`,
      tilt: -2,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(
      `Cinema`,
      `movie-subtitle`,
      `Movie Subtitle`,
      `Plain film subtitle at the bottom`,
      {
        font: `Inter`,
        fontWeight: 600,
        fontSize: 4.2,
        textColor: `#f4f1e8`,
        strokeWidth: 6,
        shadowBlur: 6,
        shadowOffset: 2,
        position: 0.9,
        activeMode: `none`,
        animation: `none`,
      },
    ),
    B(`Cinema`, `film-serif`, `Film Serif`, `Cream serif, gentle shadow`, {
      font: `DM Serif Display`,
      fontWeight: 400,
      fontSize: 6,
      textColor: `#f1ead9`,
      shadowBlur: 20,
      shadowOffset: 4,
      activeMode: `none`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(`Cinema`, `gold-foil`, `Gold Foil`, `Engraved gold capitals`, {
      font: `Cinzel`,
      fontWeight: 700,
      fontSize: 5.2,
      uppercase: !0,
      tracking: 0.08,
      gradColors: Gi,
      strokeWidth: 5,
      strokeColor: `#2a1a00`,
      shadowBlur: 12,
      shadowOffset: 6,
      activeMode: `none`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(`Cinema`, `luxury-spaced`, `Luxury Spaced`, `Wide, small, expensive`, {
      font: `Montserrat`,
      fontWeight: 600,
      fontSize: 3.4,
      uppercase: !0,
      tracking: 0.35,
      textColor: `#f5efe3`,
      shadowBlur: 16,
      shadowOffset: 2,
      activeMode: `none`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(`Cinema`, `noir-fade`, `Noir Fade`, `Italic serif that blurs in`, {
      font: `Playfair Display`,
      fontWeight: 700,
      italic: !0,
      fontSize: 6,
      textColor: `#e9e9e9`,
      shadowBlur: 30,
      shadowOffset: 4,
      activeMode: `none`,
      animation: `blur`,
      animationTarget: `line`,
      animationDuration: 0.4,
    }),
    B(`Cinema`, `documentary`, `Documentary`, `Dark strip, left aligned`, {
      font: `Inter`,
      fontWeight: 600,
      fontSize: 4.2,
      textColor: `#ffffff`,
      bgColor: `#000000`,
      bgOpacity: 0.6,
      boxMode: `box`,
      boxRadius: 8,
      align: `left`,
      position: 0.88,
      activeMode: `none`,
      animation: `slide-right`,
      animationTarget: `line`,
    }),
    B(`Cinema`, `poetic-italic`, `Poetic Italic`, `Slow italic serif`, {
      font: `DM Serif Display`,
      fontWeight: 400,
      italic: !0,
      fontSize: 6.4,
      textColor: `#fff4e0`,
      shadowBlur: 24,
      shadowOffset: 4,
      activeMode: `none`,
      animation: `fade`,
      animationTarget: `line`,
      animationDuration: 0.4,
      lineHeight: 1.2,
    }),
    B(`Cinema`, `trailer-slam`, `Trailer Slam`, `Huge condensed capitals`, {
      font: `Oswald`,
      fontWeight: 700,
      fontSize: 8,
      uppercase: !0,
      tracking: 0.1,
      textColor: `#ffffff`,
      shadowBlur: 30,
      shadowOffset: 6,
      activeMode: `none`,
      animation: `zoom`,
      animationTarget: `line`,
      animationDuration: 0.3,
    }),
    B(
      `Cinema`,
      `ghost-whisper`,
      `Ghost Whisper`,
      `Next words fade in, lower left`,
      {
        font: `Poppins`,
        fontWeight: 600,
        fontSize: 3.8,
        textColor: `#ffffff`,
        align: `left`,
        position: 0.86,
        reveal: `ghost`,
        ghostAlpha: 0.28,
        shadowBlur: 18,
        shadowOffset: 2,
        activeMode: `none`,
        animation: `none`,
        vary: `side`,
      },
    ),
    B(`Cinema`, `film-mono`, `Film Mono`, `Light mono type, soft ghosting`, {
      font: `Space Grotesk`,
      fontWeight: 700,
      fontSize: 3.8,
      tracking: 0.06,
      textColor: `#e8e8e8`,
      align: `left`,
      position: 0.88,
      reveal: `ghost`,
      ghostAlpha: 0.35,
      shadowBlur: 14,
      shadowOffset: 2,
      activeMode: `none`,
      animation: `none`,
    }),
    B(
      `Cinema`,
      `glass-title`,
      `Glass Title`,
      `Big see-through glass lettering`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 9,
        glassText: !0,
        shadowBlur: 20,
        shadowOffset: 4,
        shadowColor: `#000000`,
        position: 0.5,
        activeMode: `none`,
        animation: `blur`,
        animationTarget: `line`,
        animationDuration: 0.4,
      },
    ),
    B(
      `Motion`,
      `karaoke-sweep`,
      `Karaoke Sweep`,
      `Colour wipes across each word`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 6,
        textColor: `#ffffff`,
        strokeWidth: 10,
        highlightColor: `#ffd23f`,
        activeMode: `sweep`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(`Motion`, `tape`, `Typewriter Tape`, `Letters type out on a dark strip`, {
      font: `Special Elite`,
      fontWeight: 400,
      fontSize: 5,
      textColor: `#e9ffe9`,
      highlightColor: `#7dff8a`,
      bgColor: `#0a0f0a`,
      bgOpacity: 0.85,
      boxMode: `box`,
      boxRadius: 12,
      typewriter: !0,
      animation: `none`,
    }),
    B(`Motion`, `blur-reveal`, `Blur Reveal`, `Words come into focus`, {
      font: `Poppins`,
      fontWeight: 700,
      textColor: `#ffffff`,
      shadowBlur: 20,
      shadowOffset: 4,
      highlightColor: `#ffd23f`,
      animation: `blur`,
      animationDuration: 0.3,
    }),
    B(`Motion`, `elastic-jump`, `Elastic Jump`, `Springy words`, {
      font: `Fredoka`,
      fontWeight: 700,
      fontSize: 6.4,
      textColor: `#ffffff`,
      strokeWidth: 12,
      highlightColor: `#ffd23f`,
      animation: `elastic`,
      animationDuration: 0.4,
    }),
    B(`Motion`, `wave-letters`, `Wave Rider`, `Words float up and down`, {
      font: `Poppins`,
      fontWeight: 800,
      textColor: `#ffffff`,
      strokeWidth: 10,
      shadowOffset: 8,
      highlightColor: `#4df3ff`,
      animation: `wave`,
    }),
    B(`Motion`, `shake-emphasis`, `Shake Emphasis`, `Words rattle on entry`, {
      font: `Anton`,
      fontWeight: 400,
      fontSize: 7.4,
      uppercase: !0,
      textColor: `#ffffff`,
      strokeWidth: 14,
      highlightColor: `#ff3b3b`,
      animation: `shake`,
      animationDuration: 0.35,
    }),
    B(`Motion`, `flip-card`, `Flip Card`, `Words flip open`, {
      font: `Poppins`,
      fontWeight: 700,
      textColor: `#ffffff`,
      strokeWidth: 8,
      highlightColor: `#6cf0ff`,
      animation: `flip`,
      animationDuration: 0.25,
    }),
    B(`Motion`, `spin-in`, `Spin In`, `Words twist into place`, {
      font: `Montserrat`,
      fontWeight: 800,
      textColor: `#ffffff`,
      strokeWidth: 8,
      shadowOffset: 8,
      highlightColor: `#ffb62e`,
      animation: `spin`,
      animationDuration: 0.3,
    }),
    B(`Motion`, `zoom-burst`, `Zoom Burst`, `Quick punch zoom`, {
      font: `Bebas Neue`,
      fontWeight: 400,
      fontSize: 8.4,
      uppercase: !0,
      textColor: `#ffffff`,
      strokeWidth: 16,
      highlightColor: `#ffd400`,
      animation: `zoom`,
      animationDuration: 0.14,
    }),
    B(`Motion`, `drop-bounce`, `Drop and Bounce`, `Words fall and bounce`, {
      font: `Poppins`,
      fontWeight: 800,
      textColor: `#ffffff`,
      strokeWidth: 10,
      shadowOffset: 8,
      highlightColor: `#ff9f43`,
      animation: `drop`,
      animationDuration: 0.45,
    }),
    B(
      `Desi`,
      `nastaliq-gold`,
      `Nastaliq Gold`,
      `Gold gradient for Urdu script`,
      {
        font: `Noto Nastaliq Urdu`,
        fontWeight: 700,
        fontSize: 5.8,
        gradColors: Gi,
        strokeWidth: 7,
        strokeColor: `#2a1500`,
        shadowBlur: 14,
        shadowOffset: 6,
        activeMode: `none`,
        animation: `fade`,
        animationTarget: `line`,
        lineHeight: 2,
      },
    ),
    B(`Desi`, `naskh-neon`, `Naskh Neon`, `Cyan neon for Arabic script`, {
      font: `Noto Naskh Arabic`,
      fontWeight: 700,
      fontSize: 6,
      textColor: `#e8fbff`,
      highlightColor: `#ff3df2`,
      shadowColor: `#22e4ff`,
      shadowBlur: 50,
      glow: !0,
      animation: `fade`,
      animationTarget: `line`,
    }),
    B(
      `Desi`,
      `mehndi-ornament`,
      `Mehndi Ornament`,
      `Deep green panel, gold border`,
      {
        font: `Cinzel`,
        fontWeight: 700,
        fontSize: 4.8,
        textColor: `#ffe9a8`,
        bgColor: `#0b3d2e`,
        bgOpacity: 0.95,
        boxMode: `box`,
        boxRadius: 36,
        boxBorderColor: `#ffd36b`,
        boxBorderWidth: 4,
        boxShadow: 14,
        highlightColor: `#ffffff`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(`Desi`, `truck-art`, `Truck Art`, `Red and gold painted lettering`, {
      font: `Bungee`,
      fontWeight: 400,
      fontSize: 5.8,
      textColor: `#ffffff`,
      strokeWidth: 12,
      strokeColor: `#d6282f`,
      outline2Width: 6,
      outline2Color: `#ffd400`,
      extrude: 5,
      extrudeColor: `#00695c`,
      highlightColor: `#ffd400`,
      animation: `pop`,
    }),
    B(
      `Desi`,
      `bollywood-poster`,
      `Bollywood Poster`,
      `Tilted fire-gradient capitals`,
      {
        font: `Bebas Neue`,
        fontWeight: 400,
        fontSize: 9,
        uppercase: !0,
        gradColors: [`#ffe259`, `#ff512f`],
        strokeWidth: 12,
        strokeColor: `#3a0000`,
        extrude: 6,
        extrudeColor: `#8a0000`,
        tilt: -2,
        highlightColor: `#ffffff`,
        animation: `zoom`,
        animationTarget: `line`,
      },
    ),
    V(
      `Kinetic`,
      `brand-shoot`,
      `Brand Shoot`,
      `Big bold key words, tiny small words`,
      {
        font: `Archivo Black`,
        fontWeight: 400,
        fontSize: 7.4,
        textColor: `#f6efe0`,
        shadowBlur: 14,
        shadowOffset: 2,
        normalScale: 0.55,
        fillerScale: 0.3,
        fillerTracking: 0.1,
        tracking: -0.01,
        vary: `drift`,
        animation: `rise`,
        animationDuration: 0.22,
        activeMode: `none`,
        lineHeight: 1.05,
      },
    ),
    V(
      `Kinetic`,
      `scatter-stagger`,
      `Scatter Stagger`,
      `Lines drift left and right`,
      {
        font: `Archivo Black`,
        fontWeight: 400,
        fontSize: 7,
        textColor: `#f6efe0`,
        shadowBlur: 14,
        shadowOffset: 2,
        normalScale: 0.5,
        fillerScale: 0.28,
        fillerTracking: 0.12,
        align: `left`,
        lineShift: 22,
        vary: `side`,
        position: 0.62,
        animation: `rise`,
        animationDuration: 0.22,
        activeMode: `none`,
        lineHeight: 1,
      },
    ),
    V(
      `Kinetic`,
      `two-line-mixed`,
      `Two-Line Mixed`,
      `Big word first, small words under`,
      {
        font: `Inter`,
        fontWeight: 700,
        keyFont: `Archivo Black`,
        fontSize: 7.2,
        textColor: `#ffffff`,
        shadowBlur: 16,
        shadowOffset: 3,
        normalScale: 0.5,
        fillerScale: 0.32,
        maxWidth: 70,
        lineHeight: 1.1,
        animation: `fade`,
        activeMode: `none`,
      },
    ),
    V(
      `Kinetic`,
      `cream-grotesk`,
      `Cream Grotesk`,
      `Warm white grotesque, tight tracking`,
      {
        font: `Space Grotesk`,
        fontWeight: 700,
        fontSize: 7,
        textColor: `#fbf3e4`,
        tracking: -0.02,
        shadowBlur: 12,
        shadowOffset: 2,
        normalScale: 0.6,
        fillerScale: 0.34,
        animation: `fade`,
        activeMode: `none`,
        lineHeight: 1.05,
      },
    ),
    V(
      `Kinetic`,
      `cream-build`,
      `Cream Build Grid`,
      `Cream capitals build up word by word, one big word, wide gaps`,
      {
        font: `Inter`,
        fontWeight: 800,
        fontSize: 6.4,
        textColor: `#f8eec8`,
        uppercase: !0,
        tracking: -0.01,
        oneKey: !0,
        keyScale: 1,
        normalScale: 0.56,
        fillerScale: 0.56,
        fillerTracking: 0,
        fillerUpper: !0,
        keyUpper: !0,
        reveal: `build`,
        align: `left`,
        blockLeft: !0,
        wordGap: 3.4,
        maxWidth: 78,
        lineHeight: 1.02,
        position: 0.5,
        animation: `none`,
        activeMode: `none`,
        shadowBlur: 0,
        shadowOffset: 0,
        strokeWidth: 0,
      },
    ),
    Ui(`Neon`, `glow-single`, `Glow Single`, `Condensed white capitals with a soft glow, one word at a time`, {
      font: `Anton`,
      fontWeight: 400,
      fontSize: 9.5,
      uppercase: !0,
      textColor: `#ffffff`,
      glow: !0,
      shadowColor: `#ffffff`,
      shadowBlur: 28,
      shadowOffset: 0,
      tracking: 0.01,
      position: 0.62,
      animation: `pop`,
    }),
    V(`Kinetic`, `lime-pop`, `Lime Pop`, `Big white key word, small lime words around it`, {
      font: `Poppins`,
      fontWeight: 800,
      keyFont: `Archivo Black`,
      fontSize: 6,
      textColor: `#d4ff3a`,
      keyColor: `#ffffff`,
      oneKey: !0,
      keyScale: 1.2,
      normalScale: 0.5,
      fillerScale: 0.4,
      fillerUpper: !1,
      fillerTracking: 0,
      shadowColor: `#000000`,
      shadowBlur: 14,
      shadowOffset: 3,
      lineHeight: 1,
      position: 0.5,
      animation: `pop`,
      activeMode: `none`,
    }),
    V(`Kinetic`, `lime-stack`, `Lime Stack`, `Heavy lime key word with small words stacked around it`, {
      font: `Montserrat`,
      fontWeight: 800,
      fontSize: 7,
      textColor: `#c8ff2a`,
      keyScale: 1.3,
      normalScale: 0.62,
      fillerScale: 0.42,
      fillerUpper: !1,
      fillerTracking: 0,
      shadowColor: `#000000`,
      shadowBlur: 16,
      shadowOffset: 4,
      lineHeight: 0.95,
      reveal: `build`,
      position: 0.6,
      animation: `pop`,
      activeMode: `none`,
    }),
    V(`Accent`, `serif-bold-mix`, `Serif and Bold Mix`, `Italic serif small words, heavy lime key words`, {
      font: `Playfair Display`,
      italic: !0,
      fontWeight: 700,
      keyFont: `Archivo Black`,
      keyItalic: !1,
      fontSize: 6,
      textColor: `#ffffff`,
      keyColor: `#d6ff2e`,
      keyScale: 1.45,
      normalScale: 0.78,
      fillerScale: 0.52,
      fillerUpper: !1,
      fillerTracking: 0,
      shadowColor: `#000000`,
      shadowBlur: 14,
      shadowOffset: 3,
      lineHeight: 1,
      position: 0.5,
      animation: `pop`,
      activeMode: `none`,
    }),
    B(`Viral`, `lime-wide`, `Lime Wide`, `Wide lime capitals running edge to edge, left aligned`, {
      font: `Archivo Black`,
      fontWeight: 400,
      fontSize: 8.4,
      uppercase: !0,
      textColor: `#a8ff1f`,
      align: `left`,
      maxWidth: 100,
      lineHeight: 0.95,
      tracking: 0,
      position: 0.3,
      shadowColor: `#000000`,
      shadowBlur: 10,
      shadowOffset: 2,
      reveal: `build`,
      animation: `fade`,
      activeMode: `none`,
    }),
    V(
      `Kinetic`,
      `rhythm`,
      `Big-Small Rhythm`,
      `Three sizes, yellow active word`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 6.4,
        textColor: `#ffffff`,
        strokeWidth: 10,
        keyScale: 1.15,
        normalScale: 0.8,
        fillerScale: 0.5,
        fillerUpper: !1,
        fillerTracking: 0,
        highlightColor: `#ffd23f`,
        animation: `pop`,
      },
    ),
    V(`Kinetic`, `stack-left`, `Stack Left`, `Left aligned condensed stack`, {
      font: `Oswald`,
      fontWeight: 700,
      fontSize: 7.6,
      uppercase: !0,
      textColor: `#ffffff`,
      shadowBlur: 16,
      shadowOffset: 3,
      keyScale: 1.1,
      normalScale: 0.6,
      fillerScale: 0.4,
      align: `left`,
      position: 0.76,
      lineHeight: 0.98,
      animation: `slide-right`,
      activeMode: `none`,
    }),
    V(
      `Kinetic`,
      `stack-right`,
      `Stack Right`,
      `Right aligned condensed stack`,
      {
        font: `Oswald`,
        fontWeight: 700,
        fontSize: 7.6,
        uppercase: !0,
        textColor: `#ffffff`,
        shadowBlur: 16,
        shadowOffset: 3,
        keyScale: 1.1,
        normalScale: 0.6,
        fillerScale: 0.4,
        align: `right`,
        position: 0.76,
        lineHeight: 0.98,
        animation: `slide-left`,
        activeMode: `none`,
      },
    ),
    V(
      `Kinetic`,
      `hinglish-stack`,
      `Hinglish Stack`,
      `Clear hierarchy for mixed speech`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 6.6,
        textColor: `#ffffff`,
        strokeWidth: 12,
        normalScale: 0.7,
        fillerScale: 0.42,
        fillerUpper: !1,
        fillerTracking: 0.02,
        highlightColor: `#ffb62e`,
        activeMode: `colour`,
        animation: `pop`,
      },
    ),
    V(
      `Accent`,
      `purple-marker`,
      `Purple Marker`,
      `Purple box jumps word to word`,
      {
        font: `Poppins`,
        fontWeight: 700,
        fontSize: 6,
        textColor: `#ffffff`,
        highlightColor: `#6c4dff`,
        highlightTextColor: `#ffffff`,
        strokeWidth: 8,
        keyScale: 1,
        normalScale: 1,
        fillerScale: 0.85,
        fillerUpper: !1,
        fillerTracking: 0,
        activeMode: `box`,
        animation: `scale`,
      },
    ),
    V(`Accent`, `neon-key`, `Neon Key`, `Key words glow violet`, {
      font: `Montserrat`,
      fontWeight: 800,
      fontSize: 6,
      uppercase: !0,
      textColor: `#ffffff`,
      keyColor: `#d46bff`,
      shadowColor: `#a020f0`,
      shadowBlur: 40,
      glow: !0,
      keyScale: 1.2,
      normalScale: 0.8,
      fillerScale: 0.55,
      activeMode: `none`,
      animation: `fade`,
    }),
    V(`Accent`, `serif-key`, `Serif Key`, `Green italic serif on key words`, {
      font: `Inter`,
      fontWeight: 700,
      keyFont: `Playfair Display`,
      keyItalic: !0,
      fontSize: 5.6,
      textColor: `#ffffff`,
      keyColor: `#7dff6a`,
      strokeWidth: 8,
      keyScale: 1.3,
      normalScale: 0.8,
      fillerScale: 0.55,
      fillerUpper: !1,
      fillerTracking: 0,
      activeMode: `none`,
      animation: `pop`,
    }),
    V(
      `Accent`,
      `yellow-italic`,
      `Yellow Italic`,
      `Gold italic serif for key words`,
      {
        font: `Poppins`,
        fontWeight: 800,
        keyFont: `DM Serif Display`,
        keyItalic: !0,
        fontSize: 5.6,
        textColor: `#ffffff`,
        keyColor: `#ffe14d`,
        strokeWidth: 10,
        keyScale: 1.4,
        normalScale: 0.85,
        fillerScale: 0.6,
        fillerUpper: !1,
        fillerTracking: 0,
        activeMode: `none`,
        animation: `pop`,
      },
    ),
    V(
      `Accent`,
      `red-box-key`,
      `Red Box Key`,
      `Red block with a yellow key word`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 5.2,
        uppercase: !0,
        textColor: `#ffffff`,
        keyColor: `#ffe14d`,
        bgColor: `#e11d2e`,
        bgOpacity: 0.96,
        boxMode: `box`,
        boxRadius: 8,
        keyScale: 1.1,
        normalScale: 0.9,
        fillerScale: 0.7,
        fillerUpper: !0,
        fillerTracking: 0.04,
        activeMode: `none`,
        animation: `slide-up`,
        animationTarget: `line`,
      },
    ),
    V(
      `Accent`,
      `green-underline`,
      `Green Underline`,
      `Key word gets a green line`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 6,
        uppercase: !0,
        textColor: `#ffffff`,
        strokeWidth: 8,
        highlightColor: `#2be39a`,
        keyScale: 1.1,
        normalScale: 0.75,
        fillerScale: 0.5,
        activeMode: `underline`,
        animation: `fade`,
      },
    ),
    V(`Accent`, `gold-key`, `Gold Key`, `Gold gradient on big words`, {
      font: `Montserrat`,
      fontWeight: 800,
      fontSize: 6,
      textColor: `#ffffff`,
      gradColors: Gi,
      strokeWidth: 8,
      strokeColor: `#2a1500`,
      keyScale: 1.2,
      normalScale: 0.8,
      fillerScale: 0.5,
      fillerUpper: !1,
      fillerTracking: 0,
      activeMode: `none`,
      animation: `pop`,
    }),
    V(`Accent`, `sunset-key`, `Sunset Key`, `Glossy orange on the big word`, {
      font: `Poppins`,
      fontWeight: 800,
      fontSize: 6,
      textColor: `#ffffff`,
      gradColors: Wi,
      glossy: !0,
      strokeWidth: 10,
      strokeColor: `#4a1800`,
      extrude: 3,
      extrudeColor: `#a33a00`,
      shadowBlur: 10,
      shadowOffset: 8,
      keyScale: 1.2,
      normalScale: 0.8,
      fillerScale: 0.5,
      fillerUpper: !1,
      fillerTracking: 0,
      activeMode: `none`,
      animation: `pop`,
    }),
    V(`Accent`, `comic-key`, `Comic Key`, `Comic outline, yellow key word`, {
      font: `Bangers`,
      fontWeight: 400,
      fontSize: 6.6,
      uppercase: !0,
      textColor: `#ffffff`,
      keyColor: `#ffe14d`,
      strokeWidth: 16,
      strokeColor: `#111111`,
      extrude: 4,
      extrudeColor: `#e11d2e`,
      keyScale: 1.3,
      normalScale: 0.85,
      fillerScale: 0.6,
      activeMode: `none`,
      animation: `bounce`,
    }),
    V(`Accent`, `glow-focus`, `Glow Focus`, `The spoken word lights up`, {
      font: `Poppins`,
      fontWeight: 700,
      fontSize: 5.6,
      textColor: `#e8e8f0`,
      highlightColor: `#ffd23f`,
      keyScale: 1.1,
      normalScale: 0.8,
      fillerScale: 0.6,
      fillerUpper: !1,
      fillerTracking: 0,
      shadowBlur: 10,
      shadowOffset: 3,
      activeMode: `glow`,
      animation: `fade`,
    }),
    V(`Accent`, `sweep-key`, `Sweep Key`, `Karaoke wipe with size contrast`, {
      font: `Poppins`,
      fontWeight: 800,
      fontSize: 6,
      textColor: `#ffffff`,
      strokeWidth: 10,
      highlightColor: `#ffb62e`,
      keyScale: 1.15,
      normalScale: 0.8,
      fillerScale: 0.5,
      fillerUpper: !1,
      fillerTracking: 0,
      activeMode: `sweep`,
      animation: `fade`,
      animationTarget: `line`,
    }),
    V(
      `Accent`,
      `glass-kinetic`,
      `Glass Kinetic`,
      `Glass letters, big and small`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 7,
        glassText: !0,
        shadowBlur: 20,
        shadowOffset: 4,
        normalScale: 0.6,
        fillerScale: 0.38,
        activeMode: `none`,
        animation: `blur`,
        animationDuration: 0.3,
      },
    ),
    V(
      `Accent`,
      `bonfire-glass`,
      `Bonfire Glass`,
      `Huge glass capitals, soft small words`,
      {
        font: `Montserrat`,
        fontWeight: 800,
        fontSize: 8.6,
        uppercase: !0,
        glassText: !0,
        shadowBlur: 24,
        shadowOffset: 4,
        keyScale: 1,
        normalScale: 0.5,
        fillerScale: 0.3,
        position: 0.5,
        activeMode: `none`,
        animation: `blur`,
        animationDuration: 0.35,
      },
    ),
    V(
      `Accent`,
      `soft-lower`,
      `Soft Lower-Third`,
      `Small calm words, key word bigger`,
      {
        font: `Poppins`,
        fontWeight: 600,
        fontSize: 4.6,
        textColor: `#ffffff`,
        shadowBlur: 20,
        shadowOffset: 2,
        keyScale: 1.25,
        normalScale: 0.9,
        fillerScale: 0.75,
        fillerUpper: !1,
        fillerTracking: 0,
        align: `left`,
        position: 0.86,
        vary: `side`,
        activeMode: `none`,
        animation: `fade`,
      },
    ),
    Ui(`Punch`, `one-word-stack`, `One Word Stack`, `Huge white capitals`, {
      font: `Anton`,
      fontWeight: 400,
      fontSize: 14,
      uppercase: !0,
      textColor: `#ffffff`,
      strokeWidth: 14,
      shadowOffset: 8,
      animation: `pop`,
      animationTarget: `line`,
      animationDuration: 0.15,
    }),
    Ui(`Punch`, `slam-center`, `Slam Center`, `Condensed slam`, {
      font: `Bebas Neue`,
      fontWeight: 400,
      fontSize: 16,
      uppercase: !0,
      textColor: `#ffffff`,
      strokeWidth: 12,
      shadowOffset: 8,
      animation: `zoom`,
      animationTarget: `line`,
      animationDuration: 0.12,
    }),
    Ui(`Punch`, `yellow-punch`, `Yellow Punch`, `Yellow word, black outline`, {
      font: `Archivo Black`,
      fontWeight: 400,
      fontSize: 11,
      uppercase: !0,
      textColor: `#ffd400`,
      strokeWidth: 14,
      shadowOffset: 8,
      animation: `bounce`,
      animationTarget: `line`,
      animationDuration: 0.2,
    }),
    Ui(`Punch`, `hollow-punch`, `Hollow Punch`, `Outline only lettering`, {
      font: `Bebas Neue`,
      fontWeight: 400,
      fontSize: 16,
      uppercase: !0,
      textColor: `rgba(0,0,0,0)`,
      strokeColor: `#ffffff`,
      strokeWidth: 7,
      shadowBlur: 10,
      shadowOffset: 0,
      shadowColor: `#ffffff`,
      animation: `zoom`,
      animationTarget: `line`,
    }),
    Ui(`Punch`, `trailer-single`, `Trailer Single`, `Wide trailer capitals`, {
      font: `Oswald`,
      fontWeight: 700,
      fontSize: 12,
      uppercase: !0,
      tracking: 0.15,
      textColor: `#ffffff`,
      shadowBlur: 30,
      shadowOffset: 6,
      animation: `zoom`,
      animationTarget: `line`,
      animationDuration: 0.25,
    }),
    Ui(`Punch`, `comic-single`, `Comic Single`, `Comic burst words`, {
      font: `Bangers`,
      fontWeight: 400,
      fontSize: 14,
      uppercase: !0,
      textColor: `#ffffff`,
      strokeWidth: 16,
      strokeColor: `#111111`,
      extrude: 6,
      extrudeColor: `#e11d2e`,
      animation: `wiggle`,
      animationTarget: `line`,
      animationDuration: 0.3,
    }),
    Ui(`Glossy`, `sunset-single`, `Sunset Single`, `Glossy yellow to orange`, {
      font: `Poppins`,
      fontWeight: 800,
      fontSize: 11,
      gradColors: Wi,
      glossy: !0,
      strokeWidth: 10,
      strokeColor: `#4a1800`,
      extrude: 4,
      extrudeColor: `#a33a00`,
      shadowBlur: 14,
      shadowOffset: 10,
      animation: `elastic`,
      animationTarget: `line`,
      animationDuration: 0.4,
    }),
    Ui(
      `Glossy`,
      `mango-single`,
      `Mango Single`,
      `Mango gloss with white halo`,
      {
        font: `Righteous`,
        fontWeight: 400,
        fontSize: 12,
        gradColors: [`#ffe66d`, `#ff9f1c`],
        glossy: !0,
        strokeWidth: 12,
        strokeColor: `#7a3a00`,
        outline2Width: 6,
        outline2Color: `#ffffff`,
        shadowBlur: 12,
        shadowOffset: 8,
        animation: `pop`,
        animationTarget: `line`,
      },
    ),
    Ui(`Glossy`, `chrome-single`, `Chrome Single`, `Mirror metal, one word`, {
      font: `Archivo Black`,
      fontWeight: 400,
      fontSize: 11,
      uppercase: !0,
      gradColors: [`#ffffff`, `#8f9bb3`],
      glossy: !0,
      strokeWidth: 10,
      strokeColor: `#1b2030`,
      extrude: 5,
      extrudeColor: `#0b0e18`,
      animation: `zoom`,
      animationTarget: `line`,
    }),
    Ui(`Glossy`, `glass-single`, `Glass Single`, `See-through glass word`, {
      font: `Poppins`,
      fontWeight: 800,
      fontSize: 12,
      glassText: !0,
      shadowBlur: 24,
      shadowOffset: 4,
      animation: `blur`,
      animationTarget: `line`,
      animationDuration: 0.3,
    }),
    Ui(`Neon`, `neon-single`, `Neon Single`, `Cyan glow word`, {
      font: `Montserrat`,
      fontWeight: 800,
      fontSize: 10,
      textColor: `#e8fbff`,
      shadowColor: `#22e4ff`,
      shadowBlur: 60,
      glow: !0,
      animation: `blur`,
      animationTarget: `line`,
      animationDuration: 0.25,
    }),
    Ui(`Neon`, `club-strobe`, `Club Strobe`, `Magenta glow with glitch`, {
      font: `Bungee`,
      fontWeight: 400,
      fontSize: 9,
      textColor: `#ffffff`,
      shadowColor: `#ff2bd6`,
      shadowBlur: 50,
      glow: !0,
      animation: `glitch`,
      animationTarget: `line`,
      animationDuration: 0.3,
    }),
    Ui(`Neon`, `plasma-single`, `Plasma Single`, `Electric blue to magenta`, {
      font: `Righteous`,
      fontWeight: 400,
      fontSize: 11,
      gradColors: [`#00f5ff`, `#ff00e5`],
      shadowColor: `#7a5cff`,
      shadowBlur: 45,
      glow: !0,
      animation: `pop`,
      animationTarget: `line`,
    }),
    Ui(`Fun`, `sticker-single`, `Sticker Single`, `Tilted white sticker`, {
      font: `Fredoka`,
      fontWeight: 700,
      fontSize: 10,
      textColor: `#111111`,
      bgColor: `#ffffff`,
      bgOpacity: 1,
      boxMode: `box`,
      boxRadius: 30,
      boxBorderColor: `#111111`,
      boxBorderWidth: 5,
      boxShadow: 22,
      tilt: -4,
      animation: `pop`,
      animationTarget: `line`,
    }),
    Ui(`Fun`, `tape-single`, `Tape Single`, `Yellow tape strip`, {
      font: `Archivo Black`,
      fontWeight: 400,
      fontSize: 9,
      uppercase: !0,
      textColor: `#111111`,
      bgColor: `#ffe600`,
      bgOpacity: 1,
      boxMode: `box`,
      boxRadius: 3,
      tilt: -2,
      boxShadow: 18,
      animation: `pop`,
      animationTarget: `line`,
    }),
    Ui(`Fun`, `pixel-single`, `Pixel Single`, `Arcade word with a shake`, {
      font: `Press Start 2P`,
      fontWeight: 400,
      fontSize: 6.4,
      uppercase: !0,
      textColor: `#ffffff`,
      strokeWidth: 12,
      shadowOffset: 8,
      animation: `shake`,
      animationTarget: `line`,
      animationDuration: 0.3,
    }),
    Ui(`Cinema`, `serif-single`, `Serif Single`, `Elegant italic, one word`, {
      font: `Playfair Display`,
      fontWeight: 700,
      italic: !0,
      fontSize: 11,
      textColor: `#ffffff`,
      shadowBlur: 26,
      shadowOffset: 5,
      animation: `fade`,
      animationTarget: `line`,
      animationDuration: 0.3,
    }),
    Ui(`Cinema`, `gold-single`, `Gold Single`, `Engraved gold word`, {
      font: `Cinzel`,
      fontWeight: 700,
      fontSize: 9,
      uppercase: !0,
      tracking: 0.08,
      gradColors: Gi,
      strokeWidth: 5,
      strokeColor: `#2a1a00`,
      shadowBlur: 14,
      shadowOffset: 6,
      animation: `fade`,
      animationTarget: `line`,
      animationDuration: 0.3,
    }),
    B(
      `Reels`,
      `split-headline`,
      `Split Headline`,
      `Words build up, pushed to both edges`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.8,
        uppercase: !0,
        tracking: -0.02,
        textColor: `#0b0b0b`,
        shadowColor: `#ffffff`,
        shadowBlur: 14,
        position: 0.14,
        lineHeight: 1.08,
        maxWidth: 90,
        align: `justify`,
        reveal: `build`,
        activeMode: `none`,
        animation: `none`,
      },
    ),
    B(
      `Reels`,
      `split-headline-white`,
      `Split Headline White`,
      `The split headline for dark videos`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.8,
        uppercase: !0,
        tracking: -0.02,
        textColor: `#ffffff`,
        shadowColor: `#000000`,
        shadowBlur: 14,
        position: 0.14,
        lineHeight: 1.08,
        maxWidth: 90,
        align: `justify`,
        reveal: `build`,
        activeMode: `none`,
        animation: `none`,
      },
    ),
    B(
      `Reels`,
      `tiny-top-caps`,
      `Tiny Top Caps`,
      `Small cream capitals near the top`,
      {
        font: `Inter`,
        fontWeight: 600,
        fontSize: 2.8,
        uppercase: !0,
        tracking: 0.06,
        textColor: `#f3ead8`,
        shadowBlur: 10,
        shadowOffset: 2,
        position: 0.22,
        activeMode: `none`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(
      `Reels`,
      `small-label`,
      `Small Label`,
      `Little bold label above the speaker`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4,
        textColor: `#141414`,
        shadowColor: `#ffffff`,
        shadowBlur: 12,
        position: 0.22,
        activeMode: `none`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(
      `Reels`,
      `section-card`,
      `Section Card`,
      `Dark red text on an orange card`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.6,
        textColor: `#650b06`,
        bgColor: `#f47a30`,
        bgOpacity: 1,
        boxMode: `box`,
        boxRadius: 6,
        position: 0.5,
        maxWidth: 72,
        lineHeight: 1.35,
        activeMode: `none`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    B(
      `Reels`,
      `nastaliq-card`,
      `Nastaliq Card`,
      `Urdu lettering on an orange card`,
      {
        font: `Noto Nastaliq Urdu`,
        fontWeight: 700,
        fontSize: 5.4,
        textColor: `#7a120a`,
        bgColor: `#f47a30`,
        bgOpacity: 1,
        boxMode: `box`,
        boxRadius: 6,
        position: 0.5,
        maxWidth: 76,
        lineHeight: 1.9,
        activeMode: `none`,
        animation: `fade`,
        animationTarget: `line`,
      },
    ),
    V(
      `Reels`,
      `giant-title`,
      `Giant Title`,
      `Huge key word, small capitals under it`,
      {
        font: `Montserrat`,
        fontWeight: 800,
        fontSize: 6,
        fit: !0,
        uppercase: !0,
        tracking: -0.02,
        textColor: `#14102b`,
        shadowColor: `#ffffff`,
        shadowBlur: 18,
        keyScale: 2,
        normalScale: 0.65,
        fillerScale: 0.55,
        fillerTracking: 0,
        position: 0.5,
        lineHeight: 1,
        activeMode: `none`,
        animation: `zoom`,
        animationTarget: `line`,
      },
    ),
    V(
      `Studio`,
      `selection-box`,
      `Selection Box`,
      `Script line, big red word in a selected box`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.8,
        textColor: `#ffffff`,
        oneKey: !0,
        fillerUpper: !1,
        fillerTracking: 0,
        position: 0.66,
        activeMode: `none`,
        animationDuration: 0.25,
        shadowBlur: 18,
        shadowOffset: 4,
        keyLine: !0,
        topFont: `Pacifico`,
        keyColor: `#e30613`,
        keyBox: `#ffffff`,
        keyHandle: `#e30613`,
        keyScale: 1.9,
        normalScale: 0.85,
        fillerScale: 0.85,
        lineHeight: 1.45,
        reveal: `build`,
        animation: `fade`,
      },
    ),
    V(
      `Studio`,
      `lime-glow-key`,
      `Lime Glow Key`,
      `Small white words, big glowing lime word`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.8,
        textColor: `#ffffff`,
        oneKey: !0,
        fillerUpper: !1,
        fillerTracking: 0,
        position: 0.66,
        activeMode: `none`,
        animationDuration: 0.25,
        keyLine: !0,
        keyColor: `#eaf77a`,
        shadowColor: `#b9e000`,
        shadowBlur: 34,
        glow: !0,
        keyScale: 1.8,
        normalScale: 0.8,
        fillerScale: 0.8,
        lineHeight: 1.05,
        animation: `pop`,
      },
    ),
    V(
      `Studio`,
      `amber-stack`,
      `Amber Stack`,
      `Big amber word under a small white one`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.8,
        textColor: `#ffffff`,
        oneKey: !0,
        fillerUpper: !1,
        fillerTracking: 0,
        position: 0.66,
        activeMode: `none`,
        animationDuration: 0.25,
        shadowBlur: 18,
        shadowOffset: 4,
        keyLine: !0,
        keyColor: `#ffc21c`,
        keyScale: 1.85,
        normalScale: 0.8,
        fillerScale: 0.8,
        lineHeight: 1.05,
        animation: `rise`,
      },
    ),
    V(
      `Studio`,
      `prism-key`,
      `Prism Key`,
      `Key word in a maroon, gold and violet blend`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.8,
        textColor: `#ffffff`,
        oneKey: !0,
        fillerUpper: !1,
        fillerTracking: 0,
        position: 0.66,
        activeMode: `none`,
        animationDuration: 0.25,
        shadowBlur: 18,
        shadowOffset: 4,
        keyLine: !0,
        keyGrad: [`#8a3a5c`, `#e5b400`, `#3f12a0`],
        keyColor: `#8a3a5c`,
        keyScale: 1.9,
        normalScale: 0.8,
        fillerScale: 0.8,
        lineHeight: 1.05,
        position: 0.3,
        animation: `fade`,
      },
    ),
    V(
      `Studio`,
      `gold-serif-accent`,
      `Gold Serif Accent`,
      `Bold white words with one gold serif word`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 4.8,
        textColor: `#ffffff`,
        oneKey: !0,
        fillerUpper: !1,
        fillerTracking: 0,
        position: 0.66,
        activeMode: `none`,
        animationDuration: 0.25,
        shadowBlur: 18,
        shadowOffset: 4,
        keyFont: `Playfair Display`,
        keyItalic: !0,
        keyColor: `#f2cd6b`,
        keyScale: 1.15,
        normalScale: 1,
        fillerScale: 1,
        lineHeight: 1.1,
        maxWidth: 62,
        animation: `fade`,
      },
    ),
    B(
      `Studio`,
      `red-loop`,
      `Red Loop`,
      `A red marker loop draws around the words`,
      {
        font: `Poppins`,
        fontWeight: 800,
        fontSize: 5.4,
        textColor: `#ffffff`,
        ring: `#e30613`,
        shadowBlur: 8,
        shadowOffset: 4,
        maxWidth: 62,
        position: 0.6,
        activeMode: `none`,
        animation: `slide-up`,
      },
    ),
    B(
      `Studio`,
      `ink-headline`,
      `Ink Headline`,
      `Tight black lettering for bright scenes`,
      {
        font: `Inter`,
        fontWeight: 700,
        fontSize: 5.4,
        textColor: `#101010`,
        tracking: -0.04,
        shadowColor: `#ffffff`,
        shadowBlur: 22,
        position: 0.2,
        maxWidth: 80,
        lineHeight: 1.08,
        activeMode: `none`,
        animation: `rise`,
        animationTarget: `line`,
      },
    ),
  ],
  qi = {
    templateId: `sunburst`,
    font: `Poppins`,
    fontSize: 6,
    fontWeight: 700,
    textColor: `#ffffff`,
    highlightColor: `#ffd23f`,
    highlightTextColor: `#111111`,
    bgColor: `#000000`,
    bgOpacity: 0,
    strokeColor: `#000000`,
    strokeWidth: 0,
    shadowColor: `#000000`,
    shadowBlur: 0,
    shadowOffset: 0,
    glow: !1,
    uppercase: !1,
    position: 0.8,
    boxMode: `none`,
    boxRadius: 30,
    activeMode: `colour`,
    typewriter: !1,
    animation: `pop`,
    animationTarget: `word`,
    animationDuration: 0.18,
    lineHeight: 1.25,
    maxWidth: 86,
    gradColors: [],
    glossy: !1,
    extrude: 0,
    extrudeColor: `#000000`,
    outline2Width: 0,
    outline2Color: `#000000`,
    boxGrad: [],
    boxBorderColor: `#ffffff`,
    boxBorderWidth: 0,
    boxShadow: 0,
    tilt: 0,
    italic: !1,
    tracking: 0,
    align: `center`,
    vary: `none`,
    lineShift: 0,
    reveal: `all`,
    ghostAlpha: 0.3,
    roleMode: `off`,
    keyScale: 1,
    normalScale: 0.7,
    fillerScale: 0.45,
    fillerTracking: 0.08,
    fillerUpper: !0,
    fillerOpacity: 1,
    keyColor: ``,
    keyFont: ``,
    keyItalic: !1,
    keyUpper: !1,
    glassText: !1,
    fit: !1,
    oneKey: !1,
    keyLine: !1,
    topFont: ``,
    keyBox: ``,
    keyHandle: ``,
    keyGrad: [],
    ring: ``,
    posX: 50,
    wordGap: 1,
    blockLeft: !1,
  },
  Ji = Ki,
  Yi = (e) => Ji.find((t) => t.id === e),
  Xi = (e) => ({ ...qi, ...e }),
  {
    templateId: Zi,
    font: Qi,
    fontSize: $i,
    position: ea,
    lineHeight: ta,
    ...na
  } = qi;
function H(e, t) {
  let n = Yi(t);
  return {
    ...e,
    ...na,
    font: qi.font,
    fontSize: qi.fontSize,
    ...((n == null ? void 0 : n.patch) ?? {}),
    templateId: t,
    position: (n == null ? void 0 : n.patch.position) ?? e.position,
    lineHeight: (n == null ? void 0 : n.patch.lineHeight) ?? e.lineHeight,
  };
}
var ra =
  `Poppins.Montserrat.Inter.Space Grotesk.Oswald.Bebas Neue.Anton.Archivo Black.Bungee.Righteous.Fredoka.Playfair Display.DM Serif Display.Cinzel.Pacifico.Caveat.Permanent Marker.Bangers.Special Elite.Press Start 2P.Noto Nastaliq Urdu.Noto Naskh Arabic.Noto Sans Devanagari.Noto Sans Bengali.Noto Sans Tamil.Noto Sans Gurmukhi`.split(
    `.`,
  );
function ia({ label: e, children: t }) {
  return (0, _.jsxs)(`label`, {
    className: `block`,
    children: [
      (0, _.jsx)(`span`, { className: `label mb-1 block`, children: e }),
      t,
    ],
  });
}
function aa({ label: e, value: t, onChange: n }) {
  return (0, _.jsxs)(`label`, {
    className: `flex items-center justify-between gap-2 text-sm`,
    children: [
      (0, _.jsx)(`span`, { className: `text-mute`, children: e }),
      (0, _.jsx)(`input`, {
        type: `color`,
        value: /^#[0-9a-f]{6}$/i.test(t) ? t : `#ffffff`,
        onChange: (e) => n(e.target.value),
        "aria-label": e,
      }),
    ],
  });
}
function U({
  label: e,
  value: t,
  min: n,
  max: r,
  step: i = 1,
  onChange: a,
  unit: o = ``,
}) {
  return (0, _.jsx)(ia, {
    label: `${e}: ${Number(t.toFixed(2))}${o}`,
    children: (0, _.jsx)(`input`, {
      type: `range`,
      min: n,
      max: r,
      step: i,
      value: t,
      onChange: (e) => a(Number(e.target.value)),
    }),
  });
}
function oa({ label: e, checked: t, onChange: n }) {
  return (0, _.jsxs)(`label`, {
    className: `flex items-center gap-2 text-sm`,
    children: [
      (0, _.jsx)(`input`, {
        type: `checkbox`,
        checked: t,
        onChange: (e) => n(e.target.checked),
      }),
      ` `,
      e,
    ],
  });
}
function sa({ title: e, children: t, open: n }) {
  return (0, _.jsxs)(`details`, {
    className: `rounded-2xl border border-line bg-panel2 p-3`,
    open: n,
    children: [
      (0, _.jsx)(`summary`, {
        className: `label cursor-pointer select-none`,
        children: e,
      }),
      (0, _.jsx)(`div`, { className: `mt-3 space-y-3`, children: t }),
    ],
  });
}
var ca = {
  basic: {
    ltr: [`The`, `quick`, `brown`, `fox`],
    rtl: [`یہ`, `ایک`, `بہترین`, `مثال`],
    active: 1,
  },
  dynamic: {
    ltr: [`We`, `make`, `captions`, `that`, `pop`],
    rtl: [`یہ`, `ایک`, `بہترین`, `مثال`, `ہے`],
    active: 2,
  },
  word: {
    ltr: [`Captions`, `that`, `pop`],
    rtl: [`کیپشنز`, `جو`, `چمکیں`],
    active: 0,
  },
};
function la(e, t, n) {
  let r = e.createLinearGradient(0, 0, t, n);
  (r.addColorStop(0, `#1d2a48`),
    r.addColorStop(1, `#4a2a3e`),
    (e.fillStyle = r),
    e.fillRect(0, 0, t, n));
  let i = (r, i, a, o) => {
    let s = e.createRadialGradient(r, i, 0, r, i, a);
    (s.addColorStop(0, o),
      s.addColorStop(1, `rgba(0,0,0,0)`),
      (e.fillStyle = s),
      e.fillRect(0, 0, t, n));
  };
  (i(t * 0.2, n * 0.3, t * 0.5, `rgba(255,160,40,0.55)`),
    i(t * 0.85, n * 0.7, t * 0.55, `rgba(60,200,255,0.4)`),
    i(t * 0.5, n * 0.95, t * 0.5, `rgba(255,80,160,0.35)`));
}
function ua({ tpl: e, base: t, tab: n, rtl: r, active: i, onPick: a }) {
  let o = (0, l.useRef)(null),
    s = (0, l.useRef)(null),
    [c, u] = (0, l.useState)(!1);
  return (
    (0, l.useEffect)(() => {
      let e = o.current;
      if (!e) return;
      if (typeof IntersectionObserver > `u`) {
        u(!0);
        return;
      }
      let t = new IntersectionObserver(
        (e) => {
          e.some((e) => e.isIntersecting) && (u(!0), t.disconnect());
        },
        { rootMargin: `200px` },
      );
      return (t.observe(e), () => t.disconnect());
    }, []),
    (0, l.useEffect)(() => {
      if (!c) return;
      let i = !1;
      return (
        (async () => {
          let a = H({ ...qi, font: t.font, lineHeight: t.lineHeight }, e.id),
            o = {
              ...a,
              fontSize: Math.min(18, a.fontSize * 1.5),
              position: 0.5,
              animation:
                a.animationTarget === `line` || a.animation === `wave`
                  ? a.animation
                  : `none`,
              maxWidth: Math.min(a.maxWidth, 92),
            };
          if (
            (r && ((o.font = t.font), (o.keyFont = ``)),
            await m(o),
            i || !s.current)
          )
            return;
          let c = s.current,
            l = c.getContext(`2d`);
          if (!l) return;
          la(l, c.width, c.height);
          let u = ca[n],
            d = r ? u.rtl : u.ltr,
            f = {
              id: `thumb-` + e.id,
              start: 0,
              end: d.length,
              words: d.map((e, t) => ({
                id: `w${t}`,
                text: e,
                start: t * 0.5,
                end: (t + 1) * 0.5,
              })),
            };
          Dr(l, c.width, c.height, u.active * 0.5 + 0.3, [f], o);
        })(),
        () => {
          i = !0;
        }
      );
    }, [c, e.id, t.font, r, n]),
    (0, _.jsxs)(`button`, {
      ref: o,
      onClick: a,
      className: `overflow-hidden rounded-2xl border text-left transition ${i ? `border-accent ring-2 ring-accent` : `border-line`}`,
      "aria-pressed": i,
      title: e.blurb,
      children: [
        (0, _.jsx)(`canvas`, {
          ref: s,
          width: 300,
          height: 340,
          className: `block w-full bg-black`,
          "aria-hidden": !0,
        }),
        (0, _.jsxs)(`span`, {
          className: `block bg-panel2 px-2.5 py-1.5`,
          children: [
            (0, _.jsx)(`span`, {
              className: `block truncate text-xs font-bold`,
              children: e.name,
            }),
            (0, _.jsx)(`span`, {
              className: `block truncate text-[10px] text-mute`,
              children: e.cat,
            }),
          ],
        }),
      ],
    })
  );
}
var da = [
    [`none`, `None`],
    [`fade`, `Fade`],
    [`pop`, `Pop`],
    [`zoom`, `Zoom`],
    [`scale`, `Scale`],
    [`slide-left`, `Slide from right`],
    [`slide-right`, `Slide from left`],
    [`slide-up`, `Slide from below`],
    [`slide-down`, `Slide from above`],
    [`bounce`, `Bounce`],
    [`drop`, `Drop and bounce`],
    [`elastic`, `Elastic spring`],
    [`rise`, `Rise`],
    [`flip`, `Flip open`],
    [`spin`, `Spin in`],
    [`blur`, `Blur in`],
    [`shake`, `Shake`],
    [`wiggle`, `Wiggle`],
    [`glitch`, `Glitch`],
    [`wave`, `Wave (floating)`],
  ],
  fa = { basic: `Basic`, dynamic: `Dynamic`, word: `Word` },
  pa = {
    basic: `Whole line in one look.`,
    dynamic: `Key words big, small words tiny. Tap a word in Captions to change its size.`,
    word: `One word at a time, huge.`,
  };
function ma({
  style: e,
  setStyle: t,
  language: n,
  captions: r,
  selWord: i,
  onCaptions: a,
  mode: o,
}) {
  var s;
  let c = (n) => t({ ...e, ...n }),
    u = Gn(n),
    d = u.defaultFont.startsWith(`Noto`),
    p = [...ra, ...f()],
    m = Ji.find((t) => t.id === e.templateId),
    [g, v] = (0, l.useState)((m == null ? void 0 : m.tab) ?? `basic`),
    [y, b] = (0, l.useState)(`All`),
    x = (0, l.useMemo)(
      () => [
        `All`,
        ...Array.from(new Set(Ji.filter((e) => e.tab === g).map((e) => e.cat))),
      ],
      [g],
    ),
    S = (0, l.useMemo)(
      () => Ji.filter((e) => e.tab === g && (y === `All` || e.cat === y)),
      [g, y],
    ),
    ee = (0, l.useMemo)(
      () => ({
        basic: Ji.filter((e) => e.tab === `basic`).length,
        dynamic: Ji.filter((e) => e.tab === `dynamic`).length,
        word: Ji.filter((e) => e.tab === `word`).length,
      }),
      [],
    ),
    C = i
      ? (s = r.find((e) => e.id === i.capId)) == null
        ? void 0
        : s.words.find((e) => e.id === i.wordId)
      : void 0,
    w = e.gradColors.length >= 2;
  if (o === `animate`)
    return (0, _.jsxs)(`div`, {
      className: `space-y-4`,
      children: [
        (0, _.jsx)(ia, {
          label: `Animation`,
          children: (0, _.jsx)(`select`, {
            className: `field`,
            value: e.animation,
            onChange: (e) => c({ animation: e.target.value }),
            children: da.map(([e, t]) =>
              (0, _.jsx)(`option`, { value: e, children: t }, e),
            ),
          }),
        }),
        (0, _.jsx)(ia, {
          label: `Applies to`,
          children: (0, _.jsxs)(`select`, {
            className: `field`,
            value: e.animationTarget,
            onChange: (e) => c({ animationTarget: e.target.value }),
            children: [
              (0, _.jsx)(`option`, {
                value: `word`,
                children: `Each word as it is spoken`,
              }),
              (0, _.jsx)(`option`, {
                value: `line`,
                children: `Whole line when it appears`,
              }),
            ],
          }),
        }),
        (0, _.jsx)(U, {
          label: `Duration`,
          value: e.animationDuration,
          min: 0.05,
          max: 1,
          step: 0.01,
          unit: `s`,
          onChange: (e) => c({ animationDuration: e }),
        }),
        (0, _.jsx)(ia, {
          label: `How words appear`,
          children: (0, _.jsxs)(`select`, {
            className: `field`,
            value: e.reveal,
            onChange: (e) => c({ reveal: e.target.value }),
            children: [
              (0, _.jsx)(`option`, {
                value: `all`,
                children: `Whole line is visible`,
              }),
              (0, _.jsx)(`option`, {
                value: `build`,
                children: `Words appear as they are spoken`,
              }),
              (0, _.jsx)(`option`, {
                value: `ghost`,
                children: `Next words are faded, then light up`,
              }),
              (0, _.jsx)(`option`, {
                value: `single`,
                children: `One word at a time`,
              }),
            ],
          }),
        }),
        e.reveal === `ghost` &&
          (0, _.jsx)(U, {
            label: `Faded word opacity`,
            value: Math.round(e.ghostAlpha * 100),
            min: 0,
            max: 80,
            unit: `%`,
            onChange: (e) => c({ ghostAlpha: e / 100 }),
          }),
        (0, _.jsx)(ia, {
          label: `Active word effect`,
          children: (0, _.jsxs)(`select`, {
            className: `field`,
            value: e.activeMode,
            onChange: (e) => c({ activeMode: e.target.value }),
            children: [
              (0, _.jsx)(`option`, { value: `none`, children: `Off` }),
              (0, _.jsx)(`option`, { value: `colour`, children: `Colour` }),
              (0, _.jsx)(`option`, { value: `box`, children: `Highlight box` }),
              (0, _.jsx)(`option`, {
                value: `scale`,
                children: `Colour and enlarge`,
              }),
              (0, _.jsx)(`option`, {
                value: `underline`,
                children: `Underline draws in`,
              }),
              (0, _.jsx)(`option`, {
                value: `sweep`,
                children: `Karaoke sweep`,
              }),
              (0, _.jsx)(`option`, { value: `glow`, children: `Glow` }),
            ],
          }),
        }),
        (0, _.jsx)(oa, {
          label: `Typewriter reveal (letters appear as spoken)`,
          checked: e.typewriter,
          onChange: (e) => c({ typewriter: e }),
        }),
        (0, _.jsx)(`p`, {
          className: `text-xs text-mute`,
          children: `Right-to-left scripts reveal word by word, since letters join and cannot be split safely.`,
        }),
      ],
    });
  let te = (e) => {
    i && a(Fi(r, i.capId, i.wordId, e));
  };
  return (0, _.jsxs)(`div`, {
    className: `space-y-4`,
    children: [
      (0, _.jsxs)(`div`, {
        children: [
          (0, _.jsxs)(`span`, {
            className: `label mb-2 block`,
            children: [`Style gallery · `, Ji.length, ` styles`],
          }),
          (0, _.jsx)(`div`, {
            role: `tablist`,
            className: `mb-2 flex gap-1.5`,
            children: [`basic`, `dynamic`, `word`].map((e) =>
              (0, _.jsxs)(
                `button`,
                {
                  role: `tab`,
                  "aria-selected": g === e,
                  onClick: () => {
                    (v(e), b(`All`));
                  },
                  className: `btn btn-sm flex-1 ${g === e ? `btn-primary` : ``}`,
                  children: [
                    fa[e],
                    ` `,
                    (0, _.jsx)(`span`, {
                      className: `opacity-70`,
                      children: ee[e],
                    }),
                  ],
                },
                e,
              ),
            ),
          }),
          (0, _.jsx)(`p`, {
            className: `mb-2 text-xs text-mute`,
            children: pa[g],
          }),
          (0, _.jsx)(`div`, {
            className: `scroll-thin mb-2 flex gap-1.5 overflow-x-auto pb-1`,
            children: x.map((e) =>
              (0, _.jsx)(
                `button`,
                {
                  onClick: () => b(e),
                  className: `btn btn-sm shrink-0 ${y === e ? `btn-primary` : ``}`,
                  children: e,
                },
                e,
              ),
            ),
          }),
          (0, _.jsx)(`div`, {
            className: `grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4`,
            children: S.map((n) =>
              (0, _.jsx)(
                ua,
                {
                  tpl: n,
                  base: e,
                  tab: g,
                  rtl: u.rtl,
                  active: e.templateId === n.id,
                  onPick: () => {
                    let r = H(e, n.id);
                    t(d ? { ...r, font: e.font, keyFont: `` } : r);
                  },
                },
                n.id + g,
              ),
            ),
          }),
        ],
      }),
      (0, _.jsxs)(ia, {
        label: `Font`,
        children: [
          (0, _.jsxs)(`div`, {
            className: `flex gap-2`,
            children: [
              (0, _.jsx)(`select`, {
                className: `field`,
                value: e.font,
                onChange: (e) => c({ font: e.target.value }),
                children: p.map((e) =>
                  (0, _.jsx)(`option`, { value: e, children: e }, e),
                ),
              }),
              (0, _.jsxs)(`label`, {
                className: `btn btn-sm shrink-0`,
                title: `Upload a .ttf, .otf or .woff2 font`,
                children: [
                  `Upload`,
                  (0, _.jsx)(`input`, {
                    type: `file`,
                    accept: `.ttf,.otf,.woff,.woff2`,
                    className: `sr-only`,
                    onChange: async (e) => {
                      var t;
                      let n = (t = e.target.files) == null ? void 0 : t[0];
                      if (n) {
                        try {
                          let e = await h(n);
                          c({ font: e });
                        } catch {
                          alert(`That font file could not be loaded.`);
                        }
                        e.target.value = ``;
                      }
                    },
                  }),
                ],
              }),
            ],
          }),
          (0, _.jsxs)(`p`, {
            className: `mt-1 text-xs text-mute`,
            children: [`Suggested for `, u.label, `: `, u.defaultFont],
          }),
        ],
      }),
      (0, _.jsxs)(`div`, {
        className: `grid grid-cols-2 gap-3`,
        children: [
          (0, _.jsx)(U, {
            label: `Size`,
            value: e.fontSize,
            min: 2,
            max: 18,
            step: 0.1,
            unit: `%`,
            onChange: (e) => c({ fontSize: e }),
          }),
          (0, _.jsx)(U, {
            label: `Weight`,
            value: e.fontWeight,
            min: 400,
            max: 800,
            step: 100,
            onChange: (e) => c({ fontWeight: e }),
          }),
          (0, _.jsx)(U, {
            label: `Vertical position`,
            value: Math.round(e.position * 100),
            min: 8,
            max: 92,
            unit: `%`,
            onChange: (e) => c({ position: e / 100 }),
          }),
          (0, _.jsx)(U, {
            label: `Horizontal position`,
            value: Math.round(e.posX ?? 50),
            min: 0,
            max: 100,
            unit: `%`,
            onChange: (e) => c({ posX: e }),
          }),
          (0, _.jsx)(U, {
            label: `Word spacing`,
            value: e.wordGap ?? 1,
            min: 0.5,
            max: 5,
            step: 0.1,
            unit: `x`,
            onChange: (e) => c({ wordGap: e }),
          }),
          (0, _.jsx)(U, {
            label: `Line spacing`,
            value: e.lineHeight,
            min: 0.8,
            max: 2.2,
            step: 0.05,
            onChange: (e) => c({ lineHeight: e }),
          }),
          (0, _.jsx)(U, {
            label: `Text width`,
            value: e.maxWidth,
            min: 30,
            max: 95,
            unit: `%`,
            onChange: (e) => c({ maxWidth: e }),
          }),
          (0, _.jsx)(U, {
            label: `Letter spacing`,
            value: e.tracking,
            min: -0.05,
            max: 0.5,
            step: 0.01,
            unit: `em`,
            onChange: (e) => c({ tracking: e }),
          }),
        ],
      }),
      (0, _.jsxs)(sa, {
        title: `Word emphasis (big and small words)`,
        open: e.roleMode === `auto`,
        children: [
          (0, _.jsx)(oa, {
            label: `Make key words big and small words tiny`,
            checked: e.roleMode === `auto`,
            onChange: (e) => c({ roleMode: e ? `auto` : `off` }),
          }),
          e.roleMode === `auto` &&
            (0, _.jsxs)(_.Fragment, {
              children: [
                (0, _.jsxs)(`div`, {
                  className: `grid grid-cols-2 gap-3`,
                  children: [
                    (0, _.jsx)(U, {
                      label: `Key word size`,
                      value: e.keyScale,
                      min: 0.6,
                      max: 2,
                      step: 0.05,
                      unit: `x`,
                      onChange: (e) => c({ keyScale: e }),
                    }),
                    (0, _.jsx)(U, {
                      label: `Normal word size`,
                      value: e.normalScale,
                      min: 0.3,
                      max: 1.5,
                      step: 0.05,
                      unit: `x`,
                      onChange: (e) => c({ normalScale: e }),
                    }),
                    (0, _.jsx)(U, {
                      label: `Small word size`,
                      value: e.fillerScale,
                      min: 0.2,
                      max: 1.2,
                      step: 0.05,
                      unit: `x`,
                      onChange: (e) => c({ fillerScale: e }),
                    }),
                    (0, _.jsx)(U, {
                      label: `Small word spacing`,
                      value: e.fillerTracking,
                      min: 0,
                      max: 0.4,
                      step: 0.01,
                      unit: `em`,
                      onChange: (e) => c({ fillerTracking: e }),
                    }),
                    (0, _.jsx)(U, {
                      label: `Small word opacity`,
                      value: Math.round(e.fillerOpacity * 100),
                      min: 30,
                      max: 100,
                      unit: `%`,
                      onChange: (e) => c({ fillerOpacity: e / 100 }),
                    }),
                    (0, _.jsx)(ia, {
                      label: `Key word font`,
                      children: (0, _.jsxs)(`select`, {
                        className: `field`,
                        value: e.keyFont,
                        onChange: (e) => c({ keyFont: e.target.value }),
                        children: [
                          (0, _.jsx)(`option`, {
                            value: ``,
                            children: `Same as text`,
                          }),
                          p.map((e) =>
                            (0, _.jsx)(`option`, { value: e, children: e }, e),
                          ),
                        ],
                      }),
                    }),
                  ],
                }),
                (0, _.jsxs)(`div`, {
                  className: `flex flex-wrap gap-4 text-sm`,
                  children: [
                    (0, _.jsx)(oa, {
                      label: `Small words in CAPITALS`,
                      checked: e.fillerUpper,
                      onChange: (e) => c({ fillerUpper: e }),
                    }),
                    (0, _.jsx)(oa, {
                      label: `Key words in CAPITALS`,
                      checked: e.keyUpper,
                      onChange: (e) => c({ keyUpper: e }),
                    }),
                    (0, _.jsx)(oa, {
                      label: `Key words italic`,
                      checked: e.keyItalic,
                      onChange: (e) => c({ keyItalic: e }),
                    }),
                  ],
                }),
                (0, _.jsxs)(`div`, {
                  className: `flex items-center gap-2 text-sm`,
                  children: [
                    (0, _.jsx)(`span`, {
                      className: `text-mute`,
                      children: `Key word colour`,
                    }),
                    (0, _.jsx)(`input`, {
                      type: `color`,
                      value: e.keyColor || e.textColor,
                      onChange: (e) => c({ keyColor: e.target.value }),
                      "aria-label": `Key word colour`,
                    }),
                    (0, _.jsx)(`button`, {
                      className: `btn btn-sm`,
                      onClick: () => c({ keyColor: `` }),
                      children: `Same as text`,
                    }),
                  ],
                }),
                (0, _.jsxs)(`div`, {
                  className: `rounded-xl border border-line p-3`,
                  children: [
                    (0, _.jsx)(`span`, {
                      className: `label mb-2 block`,
                      children: `Selected word`,
                    }),
                    C
                      ? (0, _.jsxs)(`div`, {
                          className: `flex flex-wrap items-center gap-1.5 text-sm`,
                          children: [
                            (0, _.jsxs)(`span`, {
                              className: `mr-1 truncate`,
                              dir: `auto`,
                              children: [`“`, C.text, `”`],
                            }),
                            [
                              [`key`, `Big`],
                              [`normal`, `Medium`],
                              [`filler`, `Small`],
                            ].map(([e, t]) =>
                              (0, _.jsx)(
                                `button`,
                                {
                                  className: `btn btn-sm ${C.role === e ? `btn-primary` : ``}`,
                                  onClick: () => te(e),
                                  children: t,
                                },
                                e,
                              ),
                            ),
                            (0, _.jsx)(`button`, {
                              className: `btn btn-sm ${C.role ? `` : `btn-primary`}`,
                              onClick: () => te(void 0),
                              children: `Auto`,
                            }),
                          ],
                        })
                      : (0, _.jsx)(`p`, {
                          className: `text-xs text-mute`,
                          children: `Tap a word in the Captions tab, then come back to make it big or small.`,
                        }),
                  ],
                }),
              ],
            }),
        ],
      }),
      (0, _.jsxs)(sa, {
        title: `Layout and position`,
        children: [
          (0, _.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-3`,
            children: [
              (0, _.jsx)(ia, {
                label: `Alignment`,
                children: (0, _.jsxs)(`select`, {
                  className: `field`,
                  value: e.align,
                  onChange: (e) => c({ align: e.target.value }),
                  children: [
                    (0, _.jsx)(`option`, {
                      value: `justify`,
                      children: `Justify to edges`,
                    }),
                    (0, _.jsx)(`option`, {
                      value: `center`,
                      children: `Centre`,
                    }),
                    (0, _.jsx)(`option`, { value: `left`, children: `Left` }),
                    (0, _.jsx)(`option`, { value: `right`, children: `Right` }),
                  ],
                }),
              }),
              (0, _.jsx)(ia, {
                label: `Move around the frame`,
                children: (0, _.jsxs)(`select`, {
                  className: `field`,
                  value: e.vary,
                  onChange: (e) => c({ vary: e.target.value }),
                  children: [
                    (0, _.jsx)(`option`, {
                      value: `none`,
                      children: `Stay in place`,
                    }),
                    (0, _.jsx)(`option`, {
                      value: `side`,
                      children: `Left, centre, right`,
                    }),
                    (0, _.jsx)(`option`, {
                      value: `drift`,
                      children: `Drift up and down`,
                    }),
                  ],
                }),
              }),
              (0, _.jsx)(U, {
                label: `Stagger lines`,
                value: e.lineShift,
                min: 0,
                max: 40,
                unit: `%`,
                onChange: (e) => c({ lineShift: e }),
              }),
              (0, _.jsx)(U, {
                label: `Tilt`,
                value: e.tilt,
                min: -12,
                max: 12,
                step: 0.5,
                unit: `°`,
                onChange: (e) => c({ tilt: e }),
              }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: `flex flex-wrap gap-4 text-sm`,
            children: [
              (0, _.jsx)(oa, {
                label: `Italic`,
                checked: e.italic,
                onChange: (e) => c({ italic: e }),
              }),
              (0, _.jsx)(oa, {
                label: `UPPERCASE (Latin)`,
                checked: e.uppercase,
                onChange: (e) => c({ uppercase: e }),
              }),
            ],
          }),
        ],
      }),
      (0, _.jsxs)(sa, {
        title: `Colours and effects`,
        open: !0,
        children: [
          (0, _.jsxs)(`div`, {
            className: `space-y-2`,
            children: [
              (0, _.jsx)(aa, {
                label: `Text colour`,
                value: e.textColor,
                onChange: (e) => c({ textColor: e }),
              }),
              (0, _.jsx)(aa, {
                label: `Highlight colour`,
                value: e.highlightColor,
                onChange: (e) => c({ highlightColor: e }),
              }),
              (0, _.jsx)(aa, {
                label: `Highlight text colour`,
                value: e.highlightTextColor,
                onChange: (e) => c({ highlightTextColor: e }),
              }),
              (0, _.jsx)(aa, {
                label: `Background colour`,
                value: e.bgColor,
                onChange: (e) => c({ bgColor: e }),
              }),
              (0, _.jsx)(aa, {
                label: `Stroke colour`,
                value: e.strokeColor,
                onChange: (e) => c({ strokeColor: e }),
              }),
              (0, _.jsx)(aa, {
                label: `Shadow / glow colour`,
                value: e.shadowColor,
                onChange: (e) => c({ shadowColor: e }),
              }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-3`,
            children: [
              (0, _.jsx)(U, {
                label: `Background opacity`,
                value: Math.round(e.bgOpacity * 100),
                min: 0,
                max: 100,
                unit: `%`,
                onChange: (e) => c({ bgOpacity: e / 100 }),
              }),
              (0, _.jsx)(U, {
                label: `Corner radius`,
                value: e.boxRadius,
                min: 0,
                max: 80,
                onChange: (e) => c({ boxRadius: e }),
              }),
              (0, _.jsx)(U, {
                label: `Stroke width`,
                value: e.strokeWidth,
                min: 0,
                max: 40,
                onChange: (e) => c({ strokeWidth: e }),
              }),
              (0, _.jsx)(U, {
                label: `Shadow blur`,
                value: e.shadowBlur,
                min: 0,
                max: 80,
                onChange: (e) => c({ shadowBlur: e }),
              }),
              (0, _.jsx)(U, {
                label: `Shadow offset`,
                value: e.shadowOffset,
                min: 0,
                max: 30,
                onChange: (e) => c({ shadowOffset: e }),
              }),
              (0, _.jsx)(U, {
                label: `Outer outline`,
                value: e.outline2Width,
                min: 0,
                max: 20,
                onChange: (e) => c({ outline2Width: e }),
              }),
              (0, _.jsx)(U, {
                label: `3D depth`,
                value: e.extrude,
                min: 0,
                max: 14,
                onChange: (e) => c({ extrude: e }),
              }),
              (0, _.jsx)(U, {
                label: `Box border`,
                value: e.boxBorderWidth,
                min: 0,
                max: 12,
                onChange: (e) => c({ boxBorderWidth: e }),
              }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: `space-y-2`,
            children: [
              e.outline2Width > 0 &&
                (0, _.jsx)(aa, {
                  label: `Outer outline colour`,
                  value: e.outline2Color,
                  onChange: (e) => c({ outline2Color: e }),
                }),
              e.extrude > 0 &&
                (0, _.jsx)(aa, {
                  label: `3D depth colour`,
                  value: e.extrudeColor,
                  onChange: (e) => c({ extrudeColor: e }),
                }),
              e.boxBorderWidth > 0 &&
                (0, _.jsx)(aa, {
                  label: `Box border colour`,
                  value: e.boxBorderColor,
                  onChange: (e) => c({ boxBorderColor: e }),
                }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: `grid grid-cols-2 gap-3`,
            children: [
              (0, _.jsx)(ia, {
                label: `Background shape`,
                children: (0, _.jsxs)(`select`, {
                  className: `field`,
                  value: e.boxMode,
                  onChange: (e) => c({ boxMode: e.target.value }),
                  children: [
                    (0, _.jsx)(`option`, { value: `none`, children: `None` }),
                    (0, _.jsx)(`option`, { value: `box`, children: `One box` }),
                    (0, _.jsx)(`option`, {
                      value: `bubble`,
                      children: `Bubble per line`,
                    }),
                    (0, _.jsx)(`option`, {
                      value: `glass`,
                      children: `Glass per line`,
                    }),
                  ],
                }),
              }),
              (0, _.jsx)(U, {
                label: `Box shadow`,
                value: e.boxShadow,
                min: 0,
                max: 40,
                onChange: (e) => c({ boxShadow: e }),
              }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: `space-y-2 rounded-xl border border-line p-3`,
            children: [
              (0, _.jsx)(oa, {
                label: `Gradient text`,
                checked: w,
                onChange: (e) =>
                  c({ gradColors: e ? [`#ffd23f`, `#ff7a00`] : [] }),
              }),
              w &&
                (0, _.jsxs)(_.Fragment, {
                  children: [
                    (0, _.jsxs)(`div`, {
                      className: `flex flex-wrap items-center gap-2 text-sm`,
                      children: [
                        e.gradColors.map((t, n) =>
                          (0, _.jsx)(
                            `input`,
                            {
                              type: `color`,
                              value: t,
                              "aria-label": `Gradient colour ${n + 1}`,
                              onChange: (t) =>
                                c({
                                  gradColors: e.gradColors.map((e, r) =>
                                    r === n ? t.target.value : e,
                                  ),
                                }),
                            },
                            n,
                          ),
                        ),
                        e.gradColors.length < 3
                          ? (0, _.jsx)(`button`, {
                              className: `btn btn-sm`,
                              onClick: () =>
                                c({
                                  gradColors: [
                                    e.gradColors[0],
                                    `#ff9f1c`,
                                    e.gradColors[1],
                                  ],
                                }),
                              children: `+ colour`,
                            })
                          : (0, _.jsx)(`button`, {
                              className: `btn btn-sm`,
                              onClick: () =>
                                c({
                                  gradColors: [
                                    e.gradColors[0],
                                    e.gradColors[2],
                                  ],
                                }),
                              children: `− colour`,
                            }),
                      ],
                    }),
                    (0, _.jsx)(oa, {
                      label: `Glossy shine (light top half)`,
                      checked: e.glossy,
                      onChange: (e) => c({ glossy: e }),
                    }),
                  ],
                }),
            ],
          }),
          (0, _.jsxs)(`div`, {
            className: `flex flex-wrap gap-4 text-sm`,
            children: [
              (0, _.jsx)(oa, {
                label: `Neon glow`,
                checked: e.glow,
                onChange: (e) => c({ glow: e }),
              }),
              (0, _.jsx)(oa, {
                label: `Glass lettering`,
                checked: e.glassText,
                onChange: (e) => c({ glassText: e }),
              }),
            ],
          }),
        ],
      }),
      (0, _.jsxs)(`div`, {
        className: `rounded-2xl border border-line bg-panel2 p-3`,
        children: [
          (0, _.jsx)(`span`, {
            className: `label mb-2 block`,
            children: `Selected word colour`,
          }),
          C
            ? (0, _.jsxs)(`div`, {
                className: `flex items-center gap-2 text-sm`,
                children: [
                  (0, _.jsxs)(`span`, {
                    className: `truncate`,
                    dir: `auto`,
                    children: [`“`, C.text, `”`],
                  }),
                  (0, _.jsx)(`input`, {
                    type: `color`,
                    value: C.color || e.textColor,
                    onChange: (e) => a(Pi(r, i.capId, C.id, e.target.value)),
                    "aria-label": `Selected word colour`,
                  }),
                  (0, _.jsx)(`button`, {
                    className: `btn btn-sm`,
                    onClick: () => a(Pi(r, i.capId, C.id, void 0)),
                    children: `Reset`,
                  }),
                ],
              })
            : (0, _.jsx)(`p`, {
                className: `text-xs text-mute`,
                children: `Click a word in the Captions tab to give it its own colour.`,
              }),
        ],
      }),
    ],
  });
}
function ha({ captions: e, onApply: t }) {
  let [n, r] = (0, l.useState)(di),
    [i, a] = (0, l.useState)(ui),
    o = e.reduce((e, t) => e + t.words.length, 0);
  return (0, _.jsxs)(`div`, {
    className: `space-y-6`,
    children: [
      (0, _.jsxs)(`section`, {
        className: `space-y-3`,
        children: [
          (0, _.jsx)(`h3`, {
            className: `font-display font-bold`,
            children: `Regroup captions`,
          }),
          (0, _.jsxs)(`p`, {
            className: `text-xs text-mute`,
            children: [
              `Rebuilds the lines from the word timings. Your word edits are kept. Currently `,
              e.length,
              ` captions, `,
              o,
              ` words.`,
            ],
          }),
          (0, _.jsxs)(`label`, {
            className: `block`,
            children: [
              (0, _.jsxs)(`span`, {
                className: `label`,
                children: [`Words per screen: `, i.wordsPerScreen],
              }),
              (0, _.jsx)(`input`, {
                type: `range`,
                min: 1,
                max: 12,
                value: i.wordsPerScreen,
                onChange: (e) =>
                  a({ ...i, wordsPerScreen: Number(e.target.value) }),
              }),
            ],
          }),
          (0, _.jsxs)(`label`, {
            className: `block`,
            children: [
              (0, _.jsxs)(`span`, {
                className: `label`,
                children: [`Max line length: `, i.maxChars, ` characters`],
              }),
              (0, _.jsx)(`input`, {
                type: `range`,
                min: 10,
                max: 80,
                value: i.maxChars,
                onChange: (e) => a({ ...i, maxChars: Number(e.target.value) }),
              }),
            ],
          }),
          (0, _.jsxs)(`label`, {
            className: `block`,
            children: [
              (0, _.jsxs)(`span`, {
                className: `label`,
                children: [
                  `Pause threshold: `,
                  i.pauseThreshold.toFixed(2),
                  ` s`,
                ],
              }),
              (0, _.jsx)(`input`, {
                type: `range`,
                min: 0.1,
                max: 2,
                step: 0.05,
                value: i.pauseThreshold,
                onChange: (e) =>
                  a({ ...i, pauseThreshold: Number(e.target.value) }),
              }),
            ],
          }),
          (0, _.jsx)(`button`, {
            className: `btn btn-primary`,
            onClick: () => {
              let n = gi(e, i);
              t(n, `Regrouped into ${n.length} captions`);
            },
            children: `Apply regrouping`,
          }),
        ],
      }),
      (0, _.jsxs)(`section`, {
        className: `space-y-3`,
        children: [
          (0, _.jsx)(`h3`, {
            className: `font-display font-bold`,
            children: `Clean-up`,
          }),
          (0, _.jsxs)(`label`, {
            className: `flex items-center gap-2 text-sm`,
            children: [
              (0, _.jsx)(`input`, {
                type: `checkbox`,
                checked: n.removeFillers,
                onChange: (e) => r({ ...n, removeFillers: e.target.checked }),
              }),
              ` Remove filler words`,
            ],
          }),
          n.removeFillers &&
            (0, _.jsxs)(`label`, {
              className: `block`,
              children: [
                (0, _.jsx)(`span`, {
                  className: `label`,
                  children: `Filler list (comma separated, any language)`,
                }),
                (0, _.jsx)(`textarea`, {
                  className: `field mt-1`,
                  rows: 3,
                  dir: `auto`,
                  value: n.fillers,
                  onChange: (e) => r({ ...n, fillers: e.target.value }),
                }),
              ],
            }),
          (0, _.jsxs)(`label`, {
            className: `flex items-center gap-2 text-sm`,
            children: [
              (0, _.jsx)(`input`, {
                type: `checkbox`,
                checked: n.stripPunctuation,
                onChange: (e) =>
                  r({ ...n, stripPunctuation: e.target.checked }),
              }),
              ` Strip punctuation`,
            ],
          }),
          (0, _.jsxs)(`label`, {
            className: `flex items-center gap-2 text-sm`,
            children: [
              (0, _.jsx)(`input`, {
                type: `checkbox`,
                checked: n.stripEmoji,
                onChange: (e) => r({ ...n, stripEmoji: e.target.checked }),
              }),
              ` Strip emojis`,
            ],
          }),
          (0, _.jsxs)(`label`, {
            className: `flex items-center gap-2 text-sm`,
            children: [
              (0, _.jsx)(`input`, {
                type: `checkbox`,
                checked: n.trimSilence,
                onChange: (e) => r({ ...n, trimSilence: e.target.checked }),
              }),
              ` Trim silence gaps`,
            ],
          }),
          n.trimSilence &&
            (0, _.jsxs)(`label`, {
              className: `block`,
              children: [
                (0, _.jsxs)(`span`, {
                  className: `label`,
                  children: [
                    `Hide captions during silences longer than `,
                    n.maxSilence.toFixed(1),
                    ` s`,
                  ],
                }),
                (0, _.jsx)(`input`, {
                  type: `range`,
                  min: 0.3,
                  max: 3,
                  step: 0.1,
                  value: n.maxSilence,
                  onChange: (e) =>
                    r({ ...n, maxSilence: Number(e.target.value) }),
                }),
              ],
            }),
          (0, _.jsx)(`button`, {
            className: `btn btn-primary`,
            onClick: () => {
              let r = yi(e, n),
                i = o - r.reduce((e, t) => e + t.words.length, 0);
              t(
                r,
                `Clean-up done${i > 0 ? `, removed ${i} word${i === 1 ? `` : `s`}` : ``}`,
              );
            },
            children: `Apply clean-up`,
          }),
        ],
      }),
    ],
  });
}
var ga = (e) =>
  (e || `captions`)
    .replace(/\.[^.]+$/, ``)
    .replace(/[^\w\- ]+/g, ``)
    .trim() || `captions`;
function _a(e) {
  let [t, n] = (0, l.useState)(`1080p`),
    [r, i] = (0, l.useState)(!1),
    [a, o] = (0, l.useState)(0),
    [s, c] = (0, l.useState)(``),
    [u, d] = (0, l.useState)(null),
    f = (0, l.useRef)(null),
    p = ga(e.project.mediaName || e.project.name),
    { w: m, h } = Ur(e.aspect, t);
  return (0, _.jsxs)(`div`, {
    className: `space-y-6`,
    children: [
      (0, _.jsxs)(`section`, {
        className: `space-y-2`,
        children: [
          (0, _.jsx)(`h3`, {
            className: `font-display font-bold`,
            children: `Subtitles and project`,
          }),
          (0, _.jsxs)(`div`, {
            className: `flex flex-wrap gap-2`,
            children: [
              (0, _.jsx)(`button`, {
                className: `btn`,
                onClick: () =>
                  ei(
                    Di(e.captions),
                    `${p}.srt`,
                    `application/x-subrip;charset=utf-8`,
                  ),
                children: `SRT`,
              }),
              (0, _.jsx)(`button`, {
                className: `btn`,
                onClick: () =>
                  ei(Oi(e.captions), `${p}.vtt`, `text/vtt;charset=utf-8`),
                children: `VTT`,
              }),
              (0, _.jsx)(`button`, {
                className: `btn`,
                onClick: () => ei(ki(e.captions), `${p}.txt`),
                children: `TXT transcript`,
              }),
              (0, _.jsx)(`button`, {
                className: `btn`,
                onClick: () =>
                  ei(
                    JSON.stringify(
                      {
                        ...e.project,
                        captions: e.captions,
                        style: e.style,
                        aspect: e.aspect,
                        updatedAt: Date.now(),
                      },
                      null,
                      2,
                    ),
                    `${p}.qd.json`,
                    `application/json`,
                  ),
                children: `Project JSON`,
              }),
            ],
          }),
          (0, _.jsx)(`p`, {
            className: `text-xs text-mute`,
            children: `Files are UTF-8, so Urdu, Hindi and other scripts stay intact.`,
          }),
        ],
      }),
      (0, _.jsxs)(`section`, {
        className: `space-y-3`,
        children: [
          (0, _.jsx)(`h3`, {
            className: `font-display font-bold`,
            children: `Video with burned-in captions`,
          }),
          (0, _.jsx)(`div`, {
            className: `grid grid-cols-3 gap-2`,
            children: [`9:16`, `1:1`, `16:9`].map((t) =>
              (0, _.jsx)(
                `button`,
                {
                  className: `btn ${e.aspect === t ? `btn-primary` : ``}`,
                  "aria-pressed": e.aspect === t,
                  onClick: () => e.setAspect(t),
                  children: t,
                },
                t,
              ),
            ),
          }),
          (0, _.jsx)(`div`, {
            className: `grid grid-cols-2 gap-2`,
            children: [`720p`, `1080p`].map((e) =>
              (0, _.jsx)(
                `button`,
                {
                  className: `btn ${t === e ? `btn-primary` : ``}`,
                  "aria-pressed": t === e,
                  onClick: () => n(e),
                  children: e,
                },
                e,
              ),
            ),
          }),
          (0, _.jsxs)(`label`, {
            className: `block`,
            children: [
              (0, _.jsx)(`span`, { className: `label`, children: `Framing` }),
              (0, _.jsxs)(`select`, {
                className: `field mt-1`,
                value: e.fit,
                onChange: (t) => e.setFit(t.target.value),
                children: [
                  (0, _.jsx)(`option`, {
                    value: `cover`,
                    children: `Fill the frame (crop edges)`,
                  }),
                  (0, _.jsx)(`option`, {
                    value: `contain`,
                    children: `Fit inside (black bars)`,
                  }),
                ],
              }),
            ],
          }),
          (0, _.jsxs)(`p`, {
            className: `text-xs text-mute`,
            children: [
              `Output: `,
              m,
              `×`,
              h,
              `. `,
              Wr()
                ? `Your browser renders MP4 (H.264 + AAC) frame by frame, usually faster than playback.`
                : `Your browser lacks WebCodecs, so the video is recorded in real time (it takes as long as the clip) as WebM or MP4.`,
            ],
          }),
          r
            ? (0, _.jsxs)(`div`, {
                className: `space-y-2`,
                "aria-live": `polite`,
                children: [
                  (0, _.jsx)(`div`, {
                    className: `h-2.5 overflow-hidden rounded-full bg-panel2`,
                    children: (0, _.jsx)(`div`, {
                      className: `h-full bg-accent transition-all`,
                      style: { width: `${a}%` },
                    }),
                  }),
                  (0, _.jsx)(`p`, {
                    className: `text-xs text-mute`,
                    children: `Keep this tab in front while the video renders.`,
                  }),
                  (0, _.jsxs)(`div`, {
                    className: `flex items-center justify-between text-sm`,
                    children: [
                      (0, _.jsxs)(`span`, {
                        children: [s, ` `, Math.round(a), `%`],
                      }),
                      (0, _.jsx)(`button`, {
                        className: `btn btn-sm`,
                        onClick: () => {
                          var e;
                          return (e = f.current) == null ? void 0 : e.abort();
                        },
                        children: `Cancel`,
                      }),
                    ],
                  }),
                ],
              })
            : (0, _.jsx)(`button`, {
                className: `btn btn-primary w-full`,
                onClick: async () => {
                  if (!e.file)
                    d({
                      kind: `err`,
                      text: `Select your video or audio file again (top of the editor) to render a video.`,
                    });
                  else {
                    (i(!0), d(null), o(0), (f.current = new AbortController()));
                    try {
                      let n = await $r({
                        file: e.file,
                        isVideo: e.isVideo,
                        duration: e.duration,
                        captions: e.captions,
                        style: e.style,
                        aspect: e.aspect,
                        resolution: t,
                        fit: e.fit,
                        fallbackAudio: e.audioSamples ?? void 0,
                        onProgress: (e, t) => {
                          (o(e), c(t));
                        },
                        signal: f.current.signal,
                      });
                      (ei(n.blob, `${p}-captioned.${n.ext}`, n.blob.type),
                        d({
                          kind: n.warning ? `err` : `ok`,
                          text: `${n.warning ? n.warning + ` ` : ``}Saved ${p}-captioned.${n.ext} (${(n.blob.size / 1048576).toFixed(1)} MB, ${m}×${h}).${n.method === `mediarecorder` ? ` Your browser used real-time recording, so the file is ` + n.ext.toUpperCase() + ` with variable frame rate.` : ``}`,
                        }));
                    } catch (e) {
                      (e == null ? void 0 : e.name) === `AbortError`
                        ? d({ kind: `err`, text: `Render cancelled.` })
                        : d({
                            kind: `err`,
                            text: /memory|alloc/i.test(
                              String(e == null ? void 0 : e.message),
                            )
                              ? `Ran out of memory while rendering. Try 720p or a shorter clip.`
                              : String(
                                  (e == null ? void 0 : e.message) ||
                                    `Render failed.`,
                                ),
                          });
                    } finally {
                      i(!1);
                    }
                  }
                },
                children: `Render video`,
              }),
          u &&
            (0, _.jsx)(`p`, {
              role: `status`,
              className: `text-sm ${u.kind === `ok` ? `text-ok` : `text-danger`}`,
              children: u.text,
            }),
          !e.file &&
            (0, _.jsx)(`p`, {
              className: `text-sm text-accent`,
              children: `Your media file is not loaded. Use “Select media” above the preview to re-attach it.`,
            }),
        ],
      }),
    ],
  });
}
var va = (e, t) => t.some((t) => e instanceof t),
  ya,
  ba;
function xa() {
  return (
    ya ||
    (ya = [IDBIndex, IDBObjectStore, IDBCursor, IDBDatabase, IDBTransaction])
  );
}
function Sa() {
  return (
    ba ||
    (ba = [`advance`, `continue`, `continuePrimaryKey`].map(
      (e) => IDBCursor.prototype[e],
    ))
  );
}
var Ca = new WeakMap(),
  wa = new WeakMap(),
  Ta = new WeakMap();
function Ea(e) {
  let t = new Promise((t, n) => {
    let r = () => {
        (e.removeEventListener(`success`, i),
          e.removeEventListener(`error`, a));
      },
      i = () => {
        (t(Ma(e.result)), r());
      },
      a = () => {
        (n(e.error), r());
      };
    (e.addEventListener(`success`, i), e.addEventListener(`error`, a));
  });
  return (Ta.set(t, e), t);
}
function Da(e) {
  if (Ca.has(e)) return;
  let t = new Promise((t, n) => {
    let r = () => {
        (e.removeEventListener(`complete`, i),
          e.removeEventListener(`error`, a),
          e.removeEventListener(`abort`, a));
      },
      i = () => {
        (t(), r());
      },
      a = () => {
        (n(e.error || new DOMException(`AbortError`, `AbortError`)), r());
      };
    (e.addEventListener(`complete`, i),
      e.addEventListener(`error`, a),
      e.addEventListener(`abort`, a));
  });
  Ca.set(e, t);
}
var Oa = {
  get(e, t, n) {
    if (e instanceof IDBTransaction) {
      if (t === `done`) return Ca.get(e);
      if (t === `store`)
        return n.objectStoreNames[1]
          ? void 0
          : n.objectStore(n.objectStoreNames[0]);
    }
    return Ma(e[t]);
  },
  set(e, t, n) {
    return ((e[t] = n), !0);
  },
  has(e, t) {
    return (
      (e instanceof IDBTransaction && (t === `done` || t === `store`)) || t in e
    );
  },
};
function ka(e) {
  Oa = e(Oa);
}
function Aa(e) {
  return Sa().includes(e)
    ? function (...t) {
        return (e.apply(Na(this), t), Ma(this.request));
      }
    : function (...t) {
        return Ma(e.apply(Na(this), t));
      };
}
function ja(e) {
  return typeof e == `function`
    ? Aa(e)
    : (e instanceof IDBTransaction && Da(e),
      va(e, xa()) ? new Proxy(e, Oa) : e);
}
function Ma(e) {
  if (e instanceof IDBRequest) return Ea(e);
  if (wa.has(e)) return wa.get(e);
  let t = ja(e);
  return (Object.is(t, e) || (wa.set(e, t), Ta.set(t, e)), t);
}
var Na = (e) => Ta.get(e);
function Pa(e, t, { blocked: n, upgrade: r, blocking: i, terminated: a } = {}) {
  let o = indexedDB.open(e, t),
    s = Ma(o);
  return (
    r &&
      o.addEventListener(`upgradeneeded`, (e) => {
        r(Ma(o.result), e.oldVersion, e.newVersion, Ma(o.transaction), e);
      }),
    n && o.addEventListener(`blocked`, (e) => n(e.oldVersion, e.newVersion, e)),
    s
      .then((e) => {
        (a && e.addEventListener(`close`, () => a()),
          i &&
            e.addEventListener(`versionchange`, (e) =>
              i(e.oldVersion, e.newVersion, e),
            ));
      })
      .catch(() => {}),
    s
  );
}
var Fa = [`get`, `getKey`, `getAll`, `getAllKeys`, `count`],
  Ia = [`put`, `add`, `delete`, `clear`],
  La = {};
function Ra(e, t) {
  if (!(e instanceof IDBDatabase && !(t in e) && typeof t == `string`)) return;
  if (La[t]) return La[t];
  let n = t.replace(/FromIndex$/, ``),
    r = t !== n,
    i = Ia.includes(n);
  return !(n in (r ? IDBIndex : IDBObjectStore).prototype) ||
    !(i || Fa.includes(n))
    ? void 0
    : (La[t] = async function (e, ...t) {
        let a = this.transaction(e, i ? `readwrite` : `readonly`),
          o = a.store;
        return (
          r && (o = o.index(t.shift())),
          (await Promise.all([o[n](...t), i && a.done]))[0]
        );
      });
}
ka((e) => ({
  ...e,
  get: (t, n, r) => Ra(t, n) || e.get(t, n, r),
  has: (t, n) => !!Ra(t, n) || e.has(t, n),
}));
var za = [`advance`, `continue`, `continuePrimaryKey`],
  Ba = {},
  Va = new WeakMap(),
  Ha = new WeakMap(),
  Ua = {
    get(e, t) {
      if (!za.includes(t)) return e[t];
      let n = Ba[t];
      return (
        n ||
          (n = Ba[t] =
            function (...e) {
              Va.set(this, Ha.get(this)[t](...e));
            }),
        n
      );
    },
  };
async function* Wa(...e) {
  let t = this;
  if ((t instanceof IDBCursor || (t = await t.openCursor(...e)), !t)) return;
  t = t;
  let n = new Proxy(t, Ua);
  for (Ha.set(n, t), Ta.set(n, Na(t)); t;)
    (yield n, (t = await (Va.get(n) || t.continue())), Va.delete(n));
}
function Ga(e, t) {
  return (
    (t === Symbol.asyncIterator &&
      va(e, [IDBIndex, IDBObjectStore, IDBCursor])) ||
    (t === `iterate` && va(e, [IDBIndex, IDBObjectStore]))
  );
}
ka((e) => ({
  ...e,
  get(t, n, r) {
    return Ga(t, n) ? Wa : e.get(t, n, r);
  },
  has(t, n) {
    return Ga(t, n) || e.has(t, n);
  },
}));
var Ka = () =>
  Pa(`qureshi-designers`, 1, {
    upgrade(e) {
      e.createObjectStore(`projects`, { keyPath: `id` });
    },
  });
async function qa(e) {
  QDA.user && (e = { ...e, owner: QDA.user.email });
  try {
    await (await Ka()).put(`projects`, e);
  } catch {}
  QDX_syncPush(e);
}
async function Ja() {
  let local = [];
  try {
    local = await (await Ka()).getAll(`projects`);
  } catch {}
  return QDX_listProjects(local);
}
async function Ya(e) {
  try {
    await (await Ka()).delete(`projects`, e);
  } catch {}
  QDX_syncDelete(e);
}
function Xa(e) {
  if (!e || typeof e != `object` || !Array.isArray(e.captions) || !e.style)
    throw Error(`This file is not a Qureshi Designer project.`);
  for (let t of e.captions)
    if (!Array.isArray(t.words))
      throw Error(`Project file is damaged (captions).`);
  return {
    ...e,
    id: e.id || Math.random().toString(36).slice(2, 10),
    updatedAt: Date.now(),
  };
}
var Za = (e) =>
  `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, `0`)}.${String(Math.floor((e % 1) * 100)).padStart(2, `0`)}`;
function Qa({
  project: e,
  file: t,
  isVideo: n,
  samples: r,
  onAttach: i,
  onNew: a,
}) {
  let { t: o } = S(),
    s = oi(e.captions),
    c = s.state,
    [u, d] = (0, l.useState)(() => Xi(e.style)),
    [f, p] = (0, l.useState)(e.aspect),
    [m, h] = (0, l.useState)(`cover`),
    [g, v] = (0, l.useState)(0),
    [y, b] = (0, l.useState)(!1),
    [x, ee] = (0, l.useState)(null),
    [C, w] = (0, l.useState)(null),
    [te, T] = (0, l.useState)(`edit`),
    [ne, re] = (0, l.useState)(``),
    [prTool, prSetTool] = (0, l.useState)(`v`),
    [prLeft, prSetLeft] = (0, l.useState)(`captions`),
    [prSheet, prSetSheet] = (0, l.useState)(`none`),
    ie = (0, l.useRef)(null),
    ae = (0, l.useMemo)(() => (t ? URL.createObjectURL(t) : null), [t]);
  (0, l.useEffect)(
    () => () => {
      ae && URL.revokeObjectURL(ae);
    },
    [ae],
  );
  let oe = (0, l.useMemo)(
      () => Math.max(e.duration, c.length ? c[c.length - 1].end + 0.5 : 1, 1),
      [e.duration, c],
    ),
    se = (e) => {
      (re(e), window.setTimeout(() => re(``), 2600));
    };
  (0, l.useEffect)(() => {
    let t = window.setTimeout(() => {
      qa({
        ...e,
        captions: c,
        style: u,
        aspect: f,
        duration: oe,
        updatedAt: Date.now(),
      });
    }, 900);
    return () => window.clearTimeout(t);
  }, [c, u, f, oe, e]);
  let ce = (0, l.useCallback)((e) => s.commit(e), [s]),
    le = (0, l.useCallback)(() => {
      var e;
      let t = ((e = ie.current) == null ? void 0 : e.getTime()) ?? 0,
        n = c.find((e) => t >= e.start && t <= e.end);
      if (!n) {
        se(`Move the playhead inside a caption to split it.`);
        return;
      }
      let r = n.words.findIndex((e) => e.start >= t - 0.01);
      r <= 0
        ? se(`Move the playhead between two words.`)
        : s.commit(bi(c, n.id, r));
    }, [c, s]);
  ((0, l.useEffect)(() => {
    let e = (e) => {
      let t = e.target,
        n =
          t &&
          (t.tagName === `INPUT` ||
            t.tagName === `TEXTAREA` ||
            t.tagName === `SELECT` ||
            t.isContentEditable),
        r = e.ctrlKey || e.metaKey;
      if (r && e.key.toLowerCase() === `z`)
        (e.preventDefault(), e.shiftKey ? s.redo() : s.undo());
      else if (r && e.key.toLowerCase() === `y`) (e.preventDefault(), s.redo());
      else if (
        e.altKey &&
        (e.key === `ArrowLeft` || e.key === `ArrowRight`) &&
        x
      )
        (e.preventDefault(),
          s.commit(zi(c, x, e.key === `ArrowLeft` ? -0.01 : 0.01)));
      else if (n) e.key === `Escape` && t.blur();
      else if (e.key === ` `) {
        var i;
        (e.preventDefault(), (i = ie.current) == null || i.toggle());
      } else if (e.key === `ArrowLeft`) {
        var a;
        (e.preventDefault(),
          (a = ie.current) == null ||
            a.seek((ie.current.getTime() || 0) - (e.shiftKey ? 5 : 1)));
      } else if (e.key === `ArrowRight`) {
        var o;
        (e.preventDefault(),
          (o = ie.current) == null ||
            o.seek((ie.current.getTime() || 0) + (e.shiftKey ? 5 : 1)));
      } else if (!r && e.key.toLowerCase() === `c`) prSetTool(`c`);
      else if (!r && e.key.toLowerCase() === `v`) prSetTool(`v`);
      else
        e.key.toLowerCase() === `s`
          ? (e.preventDefault(), le())
          : (e.key === `Delete` || e.key === `Backspace`) &&
            x &&
            (e.preventDefault(),
            s.commit(c.filter((e) => e.id !== x)),
            ee(null),
            w(null));
    };
    return (
      window.addEventListener(`keydown`, e),
      () => window.removeEventListener(`keydown`, e)
    );
  }, [c, x, s, le]),
    (0, l.useEffect)(() => {
      if (!y) return;
      let e = c.find((e) => g >= e.start && g <= e.end);
      e && e.id !== x && ee(e.id);
    }, [g, y]));
  (0, l.useEffect)(() => {
    document.documentElement.classList.add(`pr-lock`);
    return () => document.documentElement.classList.remove(`pr-lock`);
  }, []);
  let prC = (0, l.useRef)(c);
  prC.current = c;
  let prTf = (id, patch) => s.replace(Mi(prC.current, id, (k) => ({ ...k, tf: { ...(k.tf || {}), ...patch } }))),
    prSeek = (tt) => {
      var q;
      return (q = ie.current) == null ? void 0 : q.seek(tt);
    },
    prPick = (id) => {
      if ((ee(id), !id)) return;
      let cp = c.find((k) => k.id === id),
        q = ie.current;
      cp && q && (q.getTime() < cp.start || q.getTime() > cp.end) && q.seek(cp.start + 0.04);
    },
    prSplitAt = (id, tt) => {
      let cp = c.find((k) => k.id === id);
      if (!cp) return;
      let wi2 = cp.words.findIndex((w) => w.start >= tt - 0.01);
      wi2 <= 0 ? se(`Click between two words to cut this caption.`) : s.commit(bi(c, id, wi2));
    },
    prStep = (d2) => prSeek(g + d2),
    prName = e.name || (t && t.name) || `Sequence`,
    prRight = [
      [`edit`, `Edit`],
      [`style`, `Style`],
      [`animate`, `Animate`],
      [`export`, `Export`],
    ],
    prLeftTabs = [
      [`captions`, `Captions`],
      [`cleanup`, `Cleanup`],
    ],
    prNav = [
      [`left`, `captions`, `Captions`, `captions`],
      [`right`, `edit`, `Edit`, `select`],
      [`right`, `style`, `Style`, `style`],
      [`right`, `animate`, `Animate`, `animate`],
      [`left`, `cleanup`, `Cleanup`, `cleanup`],
      [`right`, `export`, `Export`, `exportI`],
    ],
    prNavGo = (side, k) => {
      let on = prSheet === side && (side === `left` ? prLeft === k : te === k);
      (side === `left` ? prSetLeft(k) : T(k), prSetSheet(on ? `none` : side));
    },
    prClose = PH(`button`, { className: `pr-close`, "aria-label": `Close panel`, onClick: () => prSetSheet(`none`) }, `\u2715`),
    de = { ...e, captions: c, style: u, aspect: f, duration: oe };
  return PH(
    `div`,
    { className: `pr-ws` },
    PH(
      `div`,
      { className: `pr-top` },
      PH(`span`, { className: `pr-top-dot` }),
      PH(`span`, { className: `pr-top-name`, title: prName }, prName),
      PH(`span`, { className: `pr-top-sub` }, `Qureshi Designer Studio`),
      PH(`span`, { className: `pr-grow` }),
      PH(`button`, { className: `btn btn-sm`, onClick: a }, o(`newProject`)),
      PH(`button`, { className: `btn btn-sm btn-primary`, onClick: () => (T(`export`), prSetSheet(`right`)) }, o(`export`)),
    ),
    !t
      ? PH(
          `div`,
          { className: `pr-alert`, role: `alert` },
          PH(`span`, null, `Your media file is not loaded, so there is no video or sound in the preview. Your captions are safe. Select the same file again to continue.`),
          PH(
            `label`,
            { className: `btn btn-primary btn-sm` },
            `Select media`,
            PH(`input`, {
              type: `file`,
              className: `sr-only`,
              accept: `video/*,audio/*,.mkv,.mov`,
              onChange: (e2) => {
                var q;
                let n2 = (q = e2.target.files) == null ? void 0 : q[0];
                n2 && i(n2);
              },
            }),
          ),
        )
      : null,
    PH(
      `div`,
      { className: `pr-main`, "data-sheet": prSheet },
      PH(
        `section`,
        { className: `pr-panel pr-left`, "aria-label": `Captions panel` },
        PH(
          `div`,
          { className: `pr-ptabs`, role: `tablist` },
          prLeftTabs.map(([k, t2]) => PH(`button`, { key: k, role: `tab`, "aria-selected": prLeft === k, className: `pr-ptab` + (prLeft === k ? ` on` : ``), onClick: () => prSetLeft(k) }, t2)),
          prClose,
        ),
        PH(
          `div`,
          { className: `pr-pbody scroll-thin`, role: `tabpanel` },
          prLeft === `captions`
            ? PH(Vi, { captions: c, time: g, selectedId: x, selWord: C, onSelect: prPick, onSelWord: w, onChange: ce, onSeek: prSeek })
            : PH(ha, { captions: c, onApply: (e2, t2) => { (ce(e2), se(t2)); } }),
        ),
      ),
      PH(
        `section`,
        { className: `pr-panel pr-center`, "aria-label": `Program monitor` },
        PH(
          `div`,
          { className: `pr-ptabs` },
          PH(`span`, { className: `pr-ptab on pr-static` }, `Program: `, prName),
          PH(`span`, { className: `pr-grow` }),
          [[`9:16`, `9:16`], [`1:1`, `1:1`], [`16:9`, `16:9`]].map(([k, t2]) => PH(`button`, { key: k, className: `pr-pill` + (f === k ? ` on` : ``), onClick: () => p(k), title: `Sequence aspect ratio` }, t2)),
        ),
        PH(si, { ref: ie, captions: c, style: u, aspect: f, fit: m, mediaUrl: ae, isVideo: n, duration: oe, onTime: v, onPlaying: b, selectedId: x, onPick: prPick, onTf: prTf, onCheckpoint: s.checkpoint }),
        PH(
          `div`,
          { className: `pr-transport` },
          PH(`input`, { type: `range`, className: `pr-scrub`, min: 0, max: oe, step: 0.01, value: Math.min(g, oe), "aria-label": `Scrub`, onChange: (e2) => prSeek(Number(e2.target.value)) }),
          PH(
            `div`,
            { className: `pr-trow` },
            PH(`span`, { className: `pr-tc` }, prTc(g)),
            PH(`span`, { className: `pr-grow` }),
            PH(`button`, { className: `pr-tool`, title: `Go to start`, "aria-label": `Go to start`, onClick: () => prSeek(0) }, PI(`goStart`)),
            PH(`button`, { className: `pr-tool`, title: `Back one frame`, "aria-label": `Back one frame`, onClick: () => prStep(-1 / 30) }, PI(`stepBack`)),
            PH(`button`, { className: `pr-tool pr-play`, title: `Play / Pause (Space)`, "aria-label": y ? `Pause` : `Play`, onClick: () => { var q; return (q = ie.current) == null ? void 0 : q.toggle(); } }, PI(y ? `pause` : `play`)),
            PH(`button`, { className: `pr-tool`, title: `Forward one frame`, "aria-label": `Forward one frame`, onClick: () => prStep(1 / 30) }, PI(`stepFwd`)),
            PH(`button`, { className: `pr-tool`, title: `Go to end`, "aria-label": `Go to end`, onClick: () => prSeek(oe) }, PI(`goEnd`)),
            PH(`span`, { className: `pr-grow` }),
            PH(`button`, { className: `pr-tool pr-tool-t`, title: `Cut the caption at the playhead (S)`, onClick: le }, PI(`razor`), ` Split`),
            PH(`span`, { className: `pr-tc pr-dur` }, prTc(oe)),
          ),
        ),
      ),
      PH(
        `section`,
        { className: `pr-panel pr-right`, "aria-label": `Essential graphics panel` },
        PH(
          `div`,
          { className: `pr-ptabs`, role: `tablist` },
          prRight.map(([k, t2]) => PH(`button`, { key: k, role: `tab`, "aria-selected": te === k, className: `pr-ptab` + (te === k ? ` on` : ``), onClick: () => T(k) }, t2)),
          prClose,
        ),
        PH(
          `div`,
          { className: `pr-pbody scroll-thin`, role: `tabpanel` },
          te === `edit`
            ? PH(PrEdit, { captions: c, selectedId: x, style: u, setStyle: d, selWord: C, onSelWord: w, onCommit: ce, onLive: s.replace, onCheckpoint: s.checkpoint })
            : null,
          te === `style` || te === `animate`
            ? PH(ma, { mode: te, style: u, setStyle: d, language: e.language, captions: c, selWord: C, onCaptions: ce })
            : null,
          te === `export`
            ? PH(_a, { project: de, captions: c, style: u, aspect: f, setAspect: p, fit: m, setFit: h, file: t, isVideo: n, duration: oe, audioSamples: r })
            : null,
        ),
      ),
      PH(
        `section`,
        { className: `pr-panel pr-bottom`, "aria-label": `Timeline` },
        PH(`div`, { className: `pr-ptabs` }, PH(`span`, { className: `pr-ptab on pr-static` }, `Timeline: `, prName)),
        PH(ji, { captions: c, duration: oe, time: g, selectedId: x, samples: r, tool: prTool, onTool: prSetTool, onSelect: prPick, onSeek: prSeek, onLive: s.replace, onCheckpoint: s.checkpoint, onSplitAt: prSplitAt, onUndo: s.undo, onRedo: s.redo, canUndo: s.canUndo, canRedo: s.canRedo }),
      ),
    ),
    PH(
      `details`,
      { className: `pr-keys` },
      PH(`summary`, null, `Keyboard shortcuts`),
      PH(`p`, null, `Space play/pause · ←/→ seek 1 s (Shift 5 s) · V selection tool · C razor tool · S split at playhead · Delete remove selected caption · Alt+←/→ nudge caption 10 ms · Shift while dragging in the monitor locks the axis (or snaps rotation to 15°) · Ctrl+Z / Ctrl+Shift+Z undo / redo`),
    ),
    PH(
      `nav`,
      { className: `pr-nav`, "aria-label": `Editor panels` },
      prNav.map(([side, k, label, ic]) => PH(`button`, { key: k, className: `pr-nav-b` + (prSheet === side && (side === `left` ? prLeft === k : te === k) ? ` on` : ``), onClick: () => prNavGo(side, k) }, PI(ic), PH(`span`, null, label))),
    ),
    ne ? PH(`div`, { role: `status`, className: `pr-toast` }, ne) : null,
  );
}

var $a = {
    अ: `a`,
    आ: `aa`,
    इ: `i`,
    ई: `ee`,
    उ: `u`,
    ऊ: `oo`,
    ऋ: `ri`,
    ए: `e`,
    ऐ: `ai`,
    ओ: `o`,
    औ: `au`,
    ऑ: `o`,
    ऍ: `e`,
  },
  eo = {
    "ा": `a`,
    "ि": `i`,
    "ी": `ee`,
    "ु": `u`,
    "ू": `oo`,
    "ृ": `ri`,
    "े": `e`,
    "ै": `ai`,
    "ो": `o`,
    "ौ": `au`,
    "ॉ": `o`,
    "ॅ": `e`,
  },
  to = {
    क: `k`,
    ख: `kh`,
    ग: `g`,
    घ: `gh`,
    ङ: `n`,
    च: `ch`,
    छ: `chh`,
    ज: `j`,
    झ: `jh`,
    ञ: `n`,
    ट: `t`,
    ठ: `th`,
    ड: `d`,
    ढ: `dh`,
    ण: `n`,
    त: `t`,
    थ: `th`,
    द: `d`,
    ध: `dh`,
    न: `n`,
    प: `p`,
    फ: `f`,
    ब: `b`,
    भ: `bh`,
    म: `m`,
    य: `y`,
    र: `r`,
    ल: `l`,
    व: `v`,
    श: `sh`,
    ष: `sh`,
    स: `s`,
    ह: `h`,
    ळ: `l`,
    क्ष: `ksh`,
    ज्ञ: `gy`,
    क़: `q`,
    ख़: `kh`,
    ग़: `gh`,
    ज़: `z`,
    ड़: `r`,
    ढ़: `rh`,
    फ़: `f`,
    य़: `y`,
  },
  no = `़`,
  ro = `्`,
  io = `ं`,
  ao = `ँ`,
  oo = `ः`,
  so = `०१२३४५६७८९`;
function co(e) {
  let t = Array.from(e.normalize(`NFC`)),
    n = ``;
  for (let e = 0; e < t.length; e++) {
    let r = t[e];
    if (
      (t[e + 1] === no && to[r + no] && ((r += no), e++),
      r === `क` && t[e + 1] === ro && t[e + 2] === `ष`)
    ) {
      ((n += `ksh`),
        (e += 2),
        !eo[t[e + 1]] && t[e + 1] !== ro && (n += lo(t, e)));
      continue;
    }
    if ($a[r]) {
      n += $a[r];
      continue;
    }
    if (to[r]) {
      n += to[r];
      let i = t[e + 1];
      i && eo[i] ? ((n += eo[i]), e++) : i === ro ? e++ : (n += lo(t, e));
      continue;
    }
    if (r === io || r === ao) {
      n += `n`;
      continue;
    }
    if (r === oo) {
      n += `h`;
      continue;
    }
    if (r === `।`) {
      n += `.`;
      continue;
    }
    let i = so.indexOf(r);
    n += i >= 0 ? String(i) : r;
  }
  return n;
}
function lo(e, t) {
  let n = e[t + 1];
  return !n || !/[ऀ-ॿ]/.test(n) || n === `।` ? `` : `a`;
}
var uo = (e) => /[ऀ-ॿ]/.test(e);
function fo(e) {
  return (
    (e = e.replace(/β/g, `v`)),
    uo(e) ? co(e) : /[\u0600-\u06FF]/.test(e) ? go(e) : e
  );
}
var po = {
    ب: `b`,
    پ: `p`,
    ت: `t`,
    ٹ: `t`,
    ث: `s`,
    ج: `j`,
    چ: `ch`,
    ح: `h`,
    خ: `kh`,
    د: `d`,
    ڈ: `d`,
    ذ: `z`,
    ر: `r`,
    ڑ: `r`,
    ز: `z`,
    ژ: `zh`,
    س: `s`,
    ش: `sh`,
    ص: `s`,
    ض: `z`,
    ط: `t`,
    ظ: `z`,
    غ: `gh`,
    ف: `f`,
    ق: `q`,
    ک: `k`,
    ك: `k`,
    گ: `g`,
    ل: `l`,
    م: `m`,
    ن: `n`,
    ں: `n`,
    ہ: `h`,
    ۃ: `h`,
    ه: `h`,
    ع: ``,
  },
  mo = `۰۱۲۳۴۵۶۷۸۹`,
  ho = (e) => !!e && e in po && e !== `ع`;
function go(e) {
  return e
    .normalize(`NFC`)
    .replace(/[ً-ٰٟ]/g, ``)
    .split(/(\s+)/)
    .map((e) => (/\s+/.test(e) ? e : vo(e)))
    .join(``);
}
var _o = {
  ہے: `hai`,
  ہیں: `hain`,
  ہوں: `hoon`,
  ہو: `ho`,
  تھا: `tha`,
  تھی: `thi`,
  تھے: `the`,
  اور: `aur`,
  میں: `mein`,
  کے: `ke`,
  کی: `ki`,
  کو: `ko`,
  کا: `ka`,
  سے: `se`,
  نے: `ne`,
  پر: `par`,
  یہ: `yeh`,
  وہ: `woh`,
  بھی: `bhi`,
  نہیں: `nahin`,
  کیا: `kya`,
  کہ: `ki`,
  ہم: `hum`,
  آپ: `aap`,
  ایک: `ek`,
  اس: `is`,
  ان: `in`,
  بہت: `bahut`,
  آج: `aaj`,
  تو: `to`,
  جو: `jo`,
  کیسے: `kaise`,
  کب: `kab`,
  دوستوں: `doston`,
  اپنے: `apne`,
  اپنی: `apni`,
  لیے: `liye`,
  لئے: `liye`,
  ہی: `hi`,
  مگر: `magar`,
  لیکن: `lekin`,
  اب: `ab`,
  جب: `jab`,
  پھر: `phir`,
  ساتھ: `saath`,
  کچھ: `kuch`,
  سب: `sab`,
  بلکل: `bilkul`,
  بالکل: `bilkul`,
  مفت: `muft`,
  آسان: `aasan`,
  نمستے: `namaste`,
  نمسکار: `namaskar`,
  ویڈیو: `video`,
  ویڈیوز: `videos`,
  کیپشن: `caption`,
  کیپشنز: `captions`,
};
function vo(e) {
  let t = e.replace(/[۔،؟!?.,]+$/g, ``),
    n = e.slice(t.length).replace(`۔`, `.`).replace(`،`, `,`).replace(`؟`, `?`);
  if (_o[t]) return _o[t] + n;
  let r = Array.from(t),
    i = ``;
  for (let e = 0; e < r.length; e++) {
    let t = r[e],
      n = r[e - 1],
      a = r[e + 1],
      o = e === 0,
      s = e === r.length - 1;
    if (t === `ھ`) i += `h`;
    else if (ho(t))
      ((i += po[t]),
        ((ho(a) && !s) || (ho(a) && s && !o) || (ho(a) && s && o)) &&
          (i += `a`));
    else
      switch (t) {
        case `ا`:
          i += `a`;
          break;
        case `آ`:
          i += `aa`;
          break;
        case `و`:
          i += o
            ? a === `ی` || a === `ا` || a === `ے`
              ? `v`
              : `o`
            : ho(n) || n === `ا`
              ? `o`
              : `v`;
          break;
        case `ؤ`:
          i += `o`;
          break;
        case `ی`:
        case `ي`:
          i += o
            ? ho(a) || a === `ا` || a === `ے`
              ? `y`
              : `i`
            : a === `ا` || a === `و` || a === `ے`
              ? `y`
              : `i`;
          break;
        case `ے`:
          i += `e`;
          break;
        case `ئ`:
          i += `i`;
          break;
        case `ء`:
        case `ع`:
          break;
        default: {
          let e = mo.indexOf(t);
          i += e >= 0 ? String(e) : t;
        }
      }
  }
  return i + n;
}
var yo = `.mp4,.mov,.webm,.mkv,.mp3,.wav,.m4a,.ogg,.aac,.flac,video/*,audio/*`,
  bo = /\.(mp4|mov|webm|mkv|mp3|wav|m4a|ogg|aac|flac|m4v|opus)$/i,
  xo = (e) =>
    e >= 1048576
      ? `${(e / 1048576).toFixed(1)} MB`
      : `${Math.max(1, Math.round(e / 1024))} KB`,
  So = (e) =>
    `${Math.floor(e / 60)}:${String(Math.floor(e % 60)).padStart(2, `0`)}`;
function Co(e) {
  return new Promise((t) => {
    let n = document.createElement(
        e.type.startsWith(`audio`) ||
          /\.(mp3|wav|m4a|ogg|aac|flac|opus)$/i.test(e.name)
          ? `audio`
          : `video`,
      ),
      r = URL.createObjectURL(e),
      i = (e) => {
        (URL.revokeObjectURL(r), t(e));
      };
    ((n.preload = `metadata`),
      (n.onloadedmetadata = () => i(isFinite(n.duration) ? n.duration : null)),
      (n.onerror = () => i(null)),
      (n.src = r),
      setTimeout(() => i(null), 6e3));
  });
}
var wo = (e) =>
  e.type.startsWith(`video`) || /\.(mp4|mov|webm|mkv|m4v)$/i.test(e.name);
function To() {
  let { t: e } = S(),
    [t, n] = (0, l.useState)(`home`),
    [r, i] = (0, l.useState)(null),
    [a, o] = (0, l.useState)({ duration: null }),
    [s, c] = (0, l.useState)(`urdu`),
    [u, d] = (0, l.useState)(`accurate`),
    [f, p] = (0, l.useState)(`wasm`),
    h = te();
  (0, l.useEffect)(() => {
    oe().then(p);
  }, []);
  let auth = QDX_useAuth(),
    [loginOpen, setLoginOpen] = (0, l.useState)(!1),
    [loginMsg, setLoginMsg] = (0, l.useState)(``),
    [engine, setEngine] = (0, l.useState)(`cloud`),
    useCloud = engine === `cloud` && !!auth.cfg.transcribe;
  (0, l.useEffect)(() => {
    try {
      let q = new URLSearchParams(location.search).get(`auth_error`);
      if (q) {
        setLoginMsg(QDX_authErrors[q] || `Sign-in failed. Please try again.`);
        setLoginOpen(!0);
        history.replaceState(null, ``, location.pathname + location.hash);
      }
    } catch {}
  }, []);
  let [g, v] = (0, l.useState)(null),
    [y, b] = (0, l.useState)(null),
    [x, T] = (0, l.useState)(``),
    [ne, re] = (0, l.useState)(!1),
    [ie, ae] = (0, l.useState)([]),
    [se, ce] = (0, l.useState)({
      step: `audio`,
      audio: 0,
      download: 0,
      transcribe: 0,
      label: ``,
      dl: ``,
    }),
    ue = (0, l.useRef)({ cancelled: !1, tr: null }),
    de = (0, l.useRef)(null),
    E = () => Ja().then(ae);
  (0, l.useEffect)(() => {
    E();
  }, [t, auth.user]);
  let D = async (e) => {
      if (e && !auth.user) {
        setLoginOpen(!0);
        return;
      }
      e &&
        (!bo.test(e.name) &&
        !e.type.startsWith(`video`) &&
        !e.type.startsWith(`audio`)
          ? T(
              `That file type is not supported. Use mp4, mov, webm, mkv, mp3 or wav.`,
            )
          : (T(``),
            i(e),
            o({ duration: null }),
            n(`setup`),
            o({ duration: await Co(e) })));
    },
    O = async () => {
      if (!r) return;
      if (!auth.user) {
        setLoginOpen(!0);
        return;
      }
      (T(``), (ue.current = { cancelled: !1, tr: null }));
      let e = ue.current,
        cloud = useCloud;
      (ce({
        step: `audio`,
        audio: 0,
        download: cloud ? 100 : 0,
        transcribe: 0,
        label: `Reading file`,
        dl: ``,
        cloud,
      }),
        n(`working`));
      try {
        let t = Gn(s),
          i = t.hinglish ? t.asr || `hindi` : s,
          a = null,
          o,
          c,
          l;
        let startLocal = () => {
          a = le(u, i, {
            onStatus: (e) =>
              ce((t) => ({
                ...t,
                label: e,
                step: e === `Transcribing` ? `transcribe` : t.step,
              })),
            onDownload: (e, t, n) =>
              ce((r) => ({
                ...r,
                download: e,
                dl: n
                  ? `${(t / 1048576).toFixed(0)} / ${(n / 1048576).toFixed(0)} MB`
                  : r.dl,
              })),
            onProgress: (e) =>
              ce((t) => ({
                ...t,
                step: `transcribe`,
                download: 100,
                transcribe: e,
              })),
          });
          e.tr = a;
        };
        ce((e) => ({ ...e, step: `audio`, label: `Reading file` }));
        if (!cloud) startLocal();
        try {
          o = await Hr(r, (e, t) =>
            ce((n) => ({
              ...n,
              step: n.step === `transcribe` ? n.step : `audio`,
              audio: e,
              label: t,
            })),
          );
        } catch (e) {
          throw (a && a.cancel(), e);
        }
        if (e.cancelled) return;
        console.info(`Audio extracted via`, o.method);
        let runLocal = async () => {
          ce((e) => ({
            ...e,
            step: e.download >= 100 ? `transcribe` : `download`,
            audio: 100,
            label:
              e.download >= 100 ? `Transcribing` : `Preparing the AI model`,
          }));
          ({ words: c, device: l } = await a.run(o.samples));
        };
        if (cloud) {
          ce((e) => ({ ...e, step: `transcribe`, audio: 100, label: `Uploading audio` }));
          try {
            let res = await QDX_cloudTranscribe(
              o.samples,
              i,
              (pct, label) => ce((x) => ({ ...x, step: `transcribe`, transcribe: pct, label })),
              e,
            );
            ((c = res.words), (l = `cloud:` + res.provider));
          } catch (err) {
            if (e.cancelled || (err && err.message === `cancelled`)) return;
            if (err && err.login) {
              setLoginMsg(err.message);
              setLoginOpen(!0);
              n(`setup`);
              return;
            }
            if (!(err && err.fallback)) throw err;
            ce((x) => ({ ...x, cloud: !1, download: 0, transcribe: 0, step: `download`, label: `Cloud engine unavailable, switching to the on-device model` }));
            startLocal();
            await runLocal();
          }
        } else await runLocal();
        if (e.cancelled) return;
        let d = t.hinglish ? c.map((e) => ({ ...e, text: fo(e.text) })) : c;
        if (!d.length)
          throw Error(
            `No speech was found. Check the spoken language, or try the Accurate model.`,
          );
        let f = mi(fi(d), ui),
          p = {
            ...qi,
            font: t.defaultFont,
            lineHeight: s === `urdu` ? 2 : qi.lineHeight,
          },
          h = {
            id: ci(),
            name: r.name,
            mediaName: r.name,
            language: s,
            duration: o.duration,
            captions: f,
            style: H(p, `sunburst`),
            aspect: `9:16`,
            updatedAt: Date.now(),
          };
        ((h.style.font = t.defaultFont),
          await m(h.style),
          b(o.samples),
          v(h),
          qa(h),
          n(`editor`),
          console.info(`Transcribed on`, l));
      } catch (t) {
        if (e.cancelled || (t == null ? void 0 : t.message) === `cancelled`)
          return;
        (T(String((t == null ? void 0 : t.message) || `Something went wrong.`)),
          n(`setup`));
      }
    },
    fe = () => {
      var e;
      ((ue.current.cancelled = !0),
        ue.current.ac && ue.current.ac.abort(),
        (e = ue.current.tr) == null || e.cancel(),
        n(`setup`));
    },
    k = () => {
      (t === `working` && fe(), n(`home`), i(null), v(null), b(null), T(``));
    },
    A = (e) => {
      if (!auth.user) {
        setLoginOpen(!0);
        return;
      }
      (v(e), i(null), b(null), n(`editor`));
    },
    pe = async (e) => {
      if (e)
        try {
          A(Xa(JSON.parse(await e.text())));
        } catch (e) {
          T(
            (e == null ? void 0 : e.message) ||
              `Could not read that project file.`,
          );
        }
    },
    me = Gn(s),
    j =
      !!r &&
      (r.size > (h ? 200 : 500) * 1048576 ||
        (a.duration ?? 0) > (h ? 300 : 600));
  return (0, _.jsxs)(`div`, {
    dir: void 0,
    children: [
      (0, _.jsx)(ee, { onHome: k, nav: t === `home` }),
      (0, _.jsx)(QDX_LoginModal, { open: loginOpen, onClose: () => setLoginOpen(!1), message: loginMsg }),
      t === `editor` && g
        ? (0, _.jsx)(
            Qa,
            {
              project: g,
              file: r,
              isVideo: !r || wo(r),
              samples: y,
              onAttach: (e) => {
                i(e);
              },
              onNew: k,
            },
            g.id,
          )
        : t === `working`
          ? (0, _.jsx)(QdWait, {
              children: (0, _.jsxs)(`div`, {
                className: `card space-y-5 p-6`,
                "aria-live": `polite`,
                children: [
                  (0, _.jsx)(`h2`, {
                    className: `font-display text-2xl font-bold`,
                    children: `Working on your captions`,
                  }),
                  [
                    [`audio`, `1. Reading audio`, se.audio],
                    [`download`, se.cloud ? `2. Sending audio securely` : `2. Preparing the AI model`, se.download],
                    [`transcribe`, `3. Transcribing speech`, se.transcribe],
                  ].map(([e, t, n]) =>
                    (0, _.jsxs)(
                      `div`,
                      {
                        children: [
                          (0, _.jsxs)(`div`, {
                            className: `mb-1 flex justify-between text-sm`,
                            children: [
                              (0, _.jsx)(`span`, {
                                className:
                                  se.step === e ? `font-semibold` : `text-mute`,
                                children: t,
                              }),
                              (0, _.jsxs)(`span`, {
                                className: `tabular-nums text-mute`,
                                children: [
                                  Math.round(n),
                                  `%`,
                                  e === `download` && se.dl
                                    ? `  ·  ${se.dl}`
                                    : ``,
                                ],
                              }),
                            ],
                          }),
                          (0, _.jsx)(`div`, {
                            className: `h-2.5 overflow-hidden rounded-full bg-panel2`,
                            children: (0, _.jsx)(`div`, {
                              className: `h-full bg-accent transition-all`,
                              style: { width: `${n}%` },
                              role: `progressbar`,
                              "aria-valuenow": Math.round(n),
                              "aria-valuemin": 0,
                              "aria-valuemax": 100,
                              "aria-label": t,
                            }),
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                  (0, _.jsxs)(`p`, {
                    className: `text-sm text-mute`,
                    children: [
                      se.label,
                      se.cloud
                        ? `. Your audio is sent over an encrypted connection to the transcription engine and is not stored by us. Keep this tab open.`
                        : `. The first run downloads the model once, then it is cached in your browser. Keep this tab open.`,
                    ],
                  }),
                  (0, _.jsx)(`button`, {
                    className: `btn`,
                    onClick: fe,
                    children: e(`cancel`),
                  }),
                ],
              }),
            })
          : t === `setup` && r
            ? (0, _.jsx)(`main`, {
                className: `mx-auto max-w-3xl px-4 py-10`,
                children: (0, _.jsxs)(`div`, {
                  className: `card space-y-6 p-6`,
                  children: [
                    (0, _.jsxs)(`div`, {
                      children: [
                        (0, _.jsx)(`p`, {
                          className: `label`,
                          children: `Your file`,
                        }),
                        (0, _.jsx)(`p`, {
                          className: `mt-1 break-all font-semibold`,
                          children: r.name,
                        }),
                        (0, _.jsxs)(`p`, {
                          className: `text-sm text-mute`,
                          children: [
                            xo(r.size),
                            ` · `,
                            wo(r) ? `video` : `audio`,
                            a.duration ? ` · ${So(a.duration)}` : ``,
                          ],
                        }),
                        j &&
                          (0, _.jsxs)(`p`, {
                            className: `mt-2 rounded-lg border border-accent bg-accent/10 p-2 text-sm`,
                            role: `alert`,
                            children: [
                              `This is a large file. `,
                              h
                                ? `On a phone, files under about 5 minutes and 200 MB work best.`
                                : `Files under about 10 minutes and 500 MB work best.`,
                              ` You can continue, but it may be slow or run out of memory on some devices.`,
                            ],
                          }),
                      ],
                    }),
                    x &&
                      (0, _.jsx)(`p`, {
                        className: `rounded-lg border border-danger bg-danger/10 p-2 text-sm text-danger`,
                        role: `alert`,
                        children: x,
                      }),
                    (0, _.jsxs)(`div`, {
                      children: [
                        (0, _.jsx)(`p`, {
                          className: `label mb-2`,
                          children: e(`language`),
                        }),
                        (0, _.jsx)(`div`, {
                          className: `flex flex-wrap gap-2`,
                          role: `radiogroup`,
                          "aria-label": e(`language`),
                          children: Wn.map((e) =>
                            (0, _.jsxs)(
                              `button`,
                              {
                                role: `radio`,
                                "aria-checked": s === e.code,
                                onClick: () => c(e.code),
                                className: `btn ${s === e.code ? `btn-primary` : ``}`,
                                children: [
                                  (0, _.jsx)(`span`, { children: e.label }),
                                  e.native !== e.label &&
                                    (0, _.jsx)(`span`, {
                                      className: `opacity-70`,
                                      dir: `auto`,
                                      children: e.native,
                                    }),
                                ],
                              },
                              e.code,
                            ),
                          ),
                        }),
                        me.hinglish &&
                          (0, _.jsx)(`p`, {
                            className: `mt-2 text-xs text-mute`,
                            children: me.asr
                              ? `Roman Urdu: speech is recognised as Urdu, then converted to Roman letters on your device. Use the Accurate model for best results.`
                              : `Hinglish: speech is recognised as Hindi, then converted to Roman letters on your device. If the speaker talks Urdu, pick Roman Urdu instead.`,
                          }),
                        s === `auto` &&
                          (0, _.jsx)(`p`, {
                            className: `mt-2 text-xs text-mute`,
                            children: `Auto-detect is less reliable for Urdu versus Hindi. Pick the language yourself when you can.`,
                          }),
                        [`pashto`, `sindhi`].includes(s) &&
                          (0, _.jsxs)(`p`, {
                            className: `mt-2 text-xs text-mute`,
                            children: [
                              `Whisper has limited training data for `,
                              me.label,
                              `, so expect more mistakes. The Accurate model and the editor will help.`,
                            ],
                          }),
                      ],
                    }),
                    (0, _.jsx)(QDX_EnginePicker, { engine, setEngine, cfg: auth.cfg }),
                    !useCloud &&
                    (0, _.jsxs)(`div`, {
                      children: [
                        (0, _.jsx)(`p`, {
                          className: `label mb-2`,
                          children: e(`model`),
                        }),
                        (0, _.jsx)(`div`, {
                          className: `grid gap-2 sm:grid-cols-3`,
                          role: `radiogroup`,
                          "aria-label": e(`model`),
                          children: Object.keys(C).map((e) =>
                            (0, _.jsxs)(
                              `button`,
                              {
                                role: `radio`,
                                "aria-checked": u === e,
                                onClick: () => d(e),
                                className: `card p-3 text-left ${u === e ? `!border-accent ring-1 ring-accent` : ``}`,
                                children: [
                                  (0, _.jsx)(`span`, {
                                    className: `font-semibold`,
                                    children: C[e].label,
                                  }),
                                  ` `,
                                  (0, _.jsxs)(`span`, {
                                    className: `text-xs text-mute`,
                                    children: [
                                      w(e, f),
                                      ` download`,
                                      e === `fast` && h ? ` · recommended` : ``,
                                    ],
                                  }),
                                  (0, _.jsx)(`span`, {
                                    className: `block text-xs text-mute`,
                                    children: C[e].note,
                                  }),
                                ],
                              },
                              e,
                            ),
                          ),
                        }),
                        (0, _.jsx)(`p`, {
                          className: `mt-2 text-xs text-mute`,
                          children:
                            f === `webgpu`
                              ? `WebGPU detected: transcription will use your graphics card.`
                              : h
                                ? `On phones the small CPU model files are used. They download faster and work on more devices. Use Wi-Fi for the first run, the model is saved on your phone afterwards.`
                                : `No WebGPU in this browser: transcription runs on the CPU and will be slower. Try Chrome or Edge for speed.`,
                        }),
                      ],
                    }),
                    (0, _.jsxs)(`div`, {
                      className: `flex flex-wrap gap-2`,
                      children: [
                        (0, _.jsx)(`button`, {
                          className: `btn btn-primary`,
                          onClick: O,
                          children: e(`transcribe`),
                        }),
                        (0, _.jsx)(`button`, {
                          className: `btn`,
                          onClick: k,
                          children: `Choose another file`,
                        }),
                      ],
                    }),
                  ],
                }),
              })
            : (0, _.jsx)(ai, {
                children: (0, _.jsxs)(`section`, {
                  className: `mx-auto max-w-3xl px-4 pb-6`,
                  children: [
                    (0, _.jsxs)(`label`, {
                      onDragOver: (e) => {
                        (e.preventDefault(), re(!0));
                      },
                      onDragLeave: () => re(!1),
                      onDrop: (e) => {
                        var t;
                        (e.preventDefault(),
                          re(!1),
                          D(
                            (t = e.dataTransfer.files) == null ? void 0 : t[0],
                          ));
                      },
                      onClickCapture: (e) => {
                        auth.user || (e.preventDefault(), e.stopPropagation(), setLoginOpen(!0));
                      },
                      className: `card block cursor-pointer border-2 border-dashed p-10 text-center transition ${ne ? `!border-accent bg-accent/10` : ``}`,
                      children: [
                        (0, _.jsx)(`span`, {
                          className: `font-display block text-xl font-bold`,
                          children: e(`drop`),
                        }),
                        (0, _.jsxs)(`span`, {
                          className: `mt-1 block text-sm text-mute`,
                          children: [
                            e(`or`),
                            ` · mp4, mov, webm, mkv, mp3, wav`,
                          ],
                        }),
                        (0, _.jsx)(`span`, {
                          className: `btn btn-primary mt-4`,
                          children: auth.user ? e(`start`) : `Continue with Google to start`,
                        }),
                        (0, _.jsx)(`input`, {
                          type: `file`,
                          accept: yo,
                          className: `sr-only`,
                          onChange: (e) => {
                            var t;
                            (D((t = e.target.files) == null ? void 0 : t[0]),
                              (e.target.value = ``));
                          },
                        }),
                      ],
                    }),
                    x &&
                      (0, _.jsx)(`p`, {
                        className: `mt-3 rounded-lg border border-danger bg-danger/10 p-2 text-sm text-danger`,
                        role: `alert`,
                        children: x,
                      }),
                    (0, _.jsx)(QDX_AudioPromo, {}),
                    (0, _.jsxs)(`div`, {
                      className: `mt-4 flex flex-wrap items-center gap-2`,
                      children: [
                        (0, _.jsx)(`button`, {
                          className: `btn btn-sm`,
                          onClick: () => {
                            var e;
                            return (e = de.current) == null
                              ? void 0
                              : e.click();
                          },
                          children: `Import project JSON`,
                        }),
                        (0, _.jsx)(`input`, {
                          ref: de,
                          type: `file`,
                          accept: `.json,application/json`,
                          className: `sr-only`,
                          onChange: (e) => {
                            var t;
                            (pe((t = e.target.files) == null ? void 0 : t[0]),
                              (e.target.value = ``));
                          },
                        }),
                        (0, _.jsx)(`span`, {
                          className: `text-xs text-mute`,
                          children: `Your video stays on your device. Only the audio is sent securely for transcription. Captions and style are saved to your account.`,
                        }),
                      ],
                    }),
                    ie.length > 0 &&
                      (0, _.jsxs)(`div`, {
                        className: `mt-6`,
                        children: [
                          (0, _.jsx)(`h2`, {
                            className: `font-display mb-2 text-lg font-bold`,
                            children: e(`projects`),
                          }),
                          (0, _.jsx)(`ul`, {
                            className: `space-y-2`,
                            children: ie.map((e) =>
                              (0, _.jsxs)(
                                `li`,
                                {
                                  className: `card flex flex-wrap items-center gap-2 p-3`,
                                  children: [
                                    (0, _.jsxs)(`div`, {
                                      className: `min-w-0 flex-1`,
                                      children: [
                                        (0, _.jsx)(`p`, {
                                          className: `truncate font-semibold`,
                                          children: e.name,
                                        }),
                                        (0, _.jsxs)(`p`, {
                                          className: `text-xs text-mute`,
                                          children: [
                                            Gn(e.language).label,
                                            ` · `,
                                            e.captions.length,
                                            ` captions · `,
                                            new Date(
                                              e.updatedAt,
                                            ).toLocaleString(),
                                          ],
                                        }),
                                      ],
                                    }),
                                    (0, _.jsx)(`button`, {
                                      className: `btn btn-sm btn-primary`,
                                      onClick: () => A(e),
                                      children: `Resume`,
                                    }),
                                    (0, _.jsx)(`button`, {
                                      className: `btn btn-sm`,
                                      onClick: async () => {
                                        (await Ya(e.id), E());
                                      },
                                      "aria-label": `Delete ${e.name}`,
                                      children: `Delete`,
                                    }),
                                  ],
                                },
                                e.id,
                              ),
                            ),
                          }),
                          (0, _.jsx)(`p`, {
                            className: `mt-2 text-xs text-mute`,
                            children: `After resuming, select your video file again to see and hear it.`,
                          }),
                        ],
                      }),
                  ],
                }),
              }),
    ],
  });
}
function Eo(e) {
  "@babel/helpers - typeof";
  return (
    (Eo =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    Eo(e)
  );
}
function Do(e, t) {
  if (Eo(e) != `object` || !e) return e;
  var n;
  if (typeof Symbol < `u` && (n = e[Symbol.toPrimitive]) !== void 0) {
    var r = n.call(e, t || `default`);
    if (Eo(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Oo(e) {
  var t = Do(e, `string`);
  return Eo(t) == `symbol` ? t : t + ``;
}
function ko(e, t, n) {
  return (
    (t = Oo(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
var Ao = class extends l.Component {
  constructor(...e) {
    (super(...e), ko(this, `state`, { err: null }));
  }
  static getDerivedStateFromError(e) {
    return { err: e };
  }
  componentDidCatch(e, t) {
    console.error(`UI crash:`, e, t.componentStack);
  }
  render() {
    let { err: e } = this.state;
    return e
      ? (0, _.jsx)(`main`, {
          className: `mx-auto max-w-xl px-4 py-12`,
          children: (0, _.jsxs)(`div`, {
            className: `card space-y-3 p-6`,
            role: `alert`,
            children: [
              (0, _.jsx)(`h2`, {
                className: `font-display text-xl font-bold`,
                children: `Something went wrong on this device`,
              }),
              (0, _.jsx)(`p`, {
                className: `text-sm text-mute`,
                children: `Your captions are saved automatically. Try again, and if it keeps happening, send the message below to support.`,
              }),
              (0, _.jsx)(`pre`, {
                className: `max-h-40 overflow-auto rounded-lg bg-panel2 p-3 text-xs`,
                children: String(e.message || e).slice(0, 400),
              }),
              (0, _.jsxs)(`div`, {
                className: `flex flex-wrap gap-2`,
                children: [
                  (0, _.jsx)(`button`, {
                    className: `btn btn-primary`,
                    onClick: () => {
                      var e, t;
                      (this.setState({ err: null }),
                        (e = (t = this.props).onReset) == null || e.call(t));
                    },
                    children: `Try again`,
                  }),
                  (0, _.jsx)(`button`, {
                    className: `btn`,
                    onClick: () => location.reload(),
                    children: `Reload page`,
                  }),
                ],
              }),
            ],
          }),
        })
      : this.props.children;
  }
};
/* ===== Qureshi Designer cloud layer: Google sign-in, project sync, analytics, cloud transcription ===== */
var QDA = { user: null, ready: false, cfg: { auth: true, transcribe: null }, subs: new Set(), started: false };
function QDX_emit() {
  QDA.subs.forEach((f) => f());
}
function QDX_loadMe() {
  return fetch(`/api/me`, { credentials: `same-origin`, cache: `no-store` })
    .then((r) => r.json())
    .then((j) => {
      QDA.user = j.user || null;
      QDA.cfg = j.config || QDA.cfg;
      QDA.ready = true;
      QDX_emit();
    })
    .catch(() => {
      QDA.ready = true;
      QDA.cfg = { ...QDA.cfg, offline: true };
      QDX_emit();
    });
}
function QDX_useAuth() {
  let [, tick] = (0, l.useState)(0);
  (0, l.useEffect)(() => {
    let f = () => tick((x) => x + 1);
    QDA.subs.add(f);
    if (!QDA.started) {
      QDA.started = true;
      QDX_loadMe();
    }
    return () => QDA.subs.delete(f);
  }, []);
  return QDA;
}
function QDX_signIn() {
  location.href = `/api/auth/google/start?return=` + encodeURIComponent(location.pathname + location.search);
}
function QDX_signOut() {
  fetch(`/api/logout`, { method: `POST`, credentials: `same-origin` })
    .catch(() => {})
    .then(() => {
      location.href = `/`;
    });
}
function QDX_ids() {
  let vid = ``,
    sid = ``;
  try {
    vid = localStorage.getItem(`qd-vid`) || ``;
    if (!vid) {
      vid = crypto.randomUUID();
      localStorage.setItem(`qd-vid`, vid);
    }
  } catch {
    vid = window.__qdv || (window.__qdv = crypto.randomUUID());
  }
  try {
    sid = sessionStorage.getItem(`qd-sid`) || ``;
    if (!sid) {
      sid = crypto.randomUUID();
      sessionStorage.setItem(`qd-sid`, sid);
    }
  } catch {
    sid = window.__qds || (window.__qds = crypto.randomUUID());
  }
  return { vid, sid };
}
function QDX_track(t) {
  try {
    let { vid, sid } = QDX_ids(),
      body = JSON.stringify({ t, vid, sid, path: location.pathname, ref: document.referrer });
    if (navigator.sendBeacon) navigator.sendBeacon(`/api/track`, new Blob([body], { type: `text/plain` }));
    else fetch(`/api/track`, { method: `POST`, body, keepalive: !0 }).catch(() => {});
  } catch {}
}
var QDX_pushTimers = {};
function QDX_syncPush(p, now) {
  if (!QDA.user || !p || !p.id) return;
  let id = String(p.id);
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(id)) return;
  clearTimeout(QDX_pushTimers[id]);
  let go = () =>
    fetch(`/api/projects/` + encodeURIComponent(id), {
      method: `PUT`,
      credentials: `same-origin`,
      headers: { "content-type": `application/json` },
      body: JSON.stringify(p),
    }).catch(() => {});
  now ? go() : (QDX_pushTimers[id] = setTimeout(go, 1500));
}
function QDX_syncDelete(id) {
  if (!QDA.user) return;
  fetch(`/api/projects/` + encodeURIComponent(id), { method: `DELETE`, credentials: `same-origin` }).catch(() => {});
}
async function QDX_listProjects(localAll) {
  let me = QDA.user;
  if (!me) return [];
  let mine = [],
    claimed = ``;
  try {
    claimed = localStorage.getItem(`qd-legacy-owner`) || ``;
  } catch {}
  for (let p of localAll) {
    if (p.owner === me.email) mine.push(p);
    else if (!p.owner && (!claimed || claimed === me.email)) {
      p.owner = me.email;
      mine.push(p);
      try {
        localStorage.setItem(`qd-legacy-owner`, me.email);
      } catch {}
      try {
        await (await Ka()).put(`projects`, p);
      } catch {}
    }
  }
  let remote = [];
  try {
    let r = await fetch(`/api/projects`, { credentials: `same-origin`, cache: `no-store` });
    if (r.ok) remote = (await r.json()).projects || [];
  } catch {}
  let byId = new Map();
  for (let p of remote) byId.set(p.id, p);
  for (let p of mine) {
    let o = byId.get(p.id);
    if (!o) QDX_syncPush(p, !0);
    else if ((p.updatedAt || 0) > (o.updatedAt || 0)) {
      byId.set(p.id, p);
      QDX_syncPush(p, !0);
    }
    if (!o) byId.set(p.id, p);
  }
  return [...byId.values()].filter((p) => p && Array.isArray(p.captions)).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

/* ---- cloud transcription ---- */
function QDX_wav(samples, from, to) {
  let n = to - from,
    buf = new ArrayBuffer(44 + n * 2),
    v = new DataView(buf),
    w = (o, s) => {
      for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i));
    };
  w(0, `RIFF`);
  v.setUint32(4, 36 + n * 2, !0);
  w(8, `WAVEfmt `);
  v.setUint32(16, 16, !0);
  v.setUint16(20, 1, !0);
  v.setUint16(22, 1, !0);
  v.setUint32(24, 16e3, !0);
  v.setUint32(28, 32e3, !0);
  v.setUint16(32, 2, !0);
  v.setUint16(34, 16, !0);
  w(36, `data`);
  v.setUint32(40, n * 2, !0);
  for (let i = 0; i < n; i++) {
    let s = Math.max(-1, Math.min(1, samples[from + i]));
    v.setInt16(44 + i * 2, s < 0 ? s * 32768 : s * 32767, !0);
  }
  return new Blob([buf], { type: `audio/wav` });
}
function QDX_plan(samples) {
  // cut into ~9 minute pieces, always at the quietest 100 ms found in the last 20 seconds
  let sr = 16e3,
    target = 540 * sr,
    out = [],
    pos = 0;
  while (samples.length - pos > target + 30 * sr) {
    let a = pos + target - 20 * sr,
      b = pos + target,
      best = b,
      bestE = 1 / 0;
    for (let s = a; s < b; s += 800) {
      let e = 0;
      for (let k = s; k < s + 1600 && k < samples.length; k += 4) e += samples[k] * samples[k];
      if (e < bestE) {
        bestE = e;
        best = s + 800;
      }
    }
    out.push([pos, best]);
    pos = best;
  }
  out.push([pos, samples.length]);
  return out;
}
function QDX_err(msg, extra) {
  return Object.assign(Error(msg), extra || {});
}
async function QDX_cloudTranscribe(samples, lang, onProgress, ctl) {
  let parts = QDX_plan(samples),
    words = [],
    provider = ``,
    total = samples.length || 1;
  ctl.ac = new AbortController();
  for (let pi = 0; pi < parts.length; pi++) {
    let [from, to] = parts[pi],
      base = (from / total) * 100,
      span = ((to - from) / total) * 100,
      fake = 0,
      timer = setInterval(() => {
        fake += (92 - fake) * 0.04;
        onProgress(Math.min(99, base + (span * fake) / 100), parts.length > 1 ? `Transcribing part ${pi + 1} of ${parts.length}` : `Transcribing`);
      }, 400);
    onProgress(base, parts.length > 1 ? `Uploading part ${pi + 1} of ${parts.length}` : `Uploading audio`);
    try {
      let blob = QDX_wav(samples, from, to),
        res = null,
        lastErr = null;
      for (let attempt = 0; attempt < 3 && !res; attempt++) {
        if (ctl.cancelled) throw Error(`cancelled`);
        try {
          let r = await fetch(`/api/transcribe?lang=` + encodeURIComponent(lang), {
            method: `POST`,
            credentials: `same-origin`,
            headers: { "content-type": `audio/wav` },
            body: blob,
            signal: ctl.ac.signal,
          });
          if (r.ok) {
            res = await r.json();
            break;
          }
          let j = await r.json().catch(() => ({}));
          if (r.status === 401) {
            QDA.user = null;
            QDX_emit();
            throw QDX_err(`Your session ended. Please continue with Google again.`, { login: !0 });
          }
          if (j.error === `daily_limit`) throw QDX_err(`You reached today's limit of ${j.limitMinutes} audio minutes. Please try again tomorrow.`);
          if (j.error === `too_large`) throw QDX_err(`This audio part is too large to send. Try a shorter file.`);
          if (j.error === `empty_audio`) throw QDX_err(`No audio was found in this file.`);
          if (j.error === `busy`) {
            lastErr = QDX_err(`The transcription engine is busy right now.`, { fallback: !0 });
            await new Promise((ok) => setTimeout(ok, 2000 * (attempt + 1)));
            continue;
          }
          throw QDX_err(`Cloud transcription is unavailable (${j.error || r.status}).`, { fallback: !0 });
        } catch (e) {
          if (ctl.cancelled || (e && (e.name === `AbortError` || e.message === `cancelled`))) throw Error(`cancelled`);
          if (e instanceof TypeError) {
            lastErr = QDX_err(`Could not reach the transcription server.`, { fallback: !0 });
            await new Promise((ok) => setTimeout(ok, 1500 * (attempt + 1)));
            continue;
          }
          throw e;
        }
      }
      if (!res) throw lastErr || QDX_err(`Cloud transcription failed.`, { fallback: !0 });
      provider = res.provider || provider;
      let off = from / 16e3;
      for (let w of res.words || []) words.push({ text: w.text, start: w.start + off, end: w.end + off });
    } finally {
      clearInterval(timer);
    }
    onProgress(Math.min(100, ((to / total) * 100)), `Transcribing`);
  }
  words.sort((a, b) => a.start - b.start);
  for (let i = 1; i < words.length; i++) {
    if (words[i].start < words[i - 1].start) words[i].start = words[i - 1].start;
    if (words[i].end <= words[i].start) words[i].end = words[i].start + 0.05;
  }
  onProgress(100, `Transcribing`);
  return { words, provider };
}

/* ---- UI ---- */
function QDX_GLogo() {
  return (0, _.jsxs)(`svg`, {
    width: 18,
    height: 18,
    viewBox: `0 0 48 48`,
    "aria-hidden": `true`,
    children: [
      (0, _.jsx)(`path`, { fill: `#EA4335`, d: `M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z` }),
      (0, _.jsx)(`path`, { fill: `#4285F4`, d: `M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z` }),
      (0, _.jsx)(`path`, { fill: `#FBBC05`, d: `M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z` }),
      (0, _.jsx)(`path`, { fill: `#34A853`, d: `M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z` }),
    ],
  });
}
function QDX_GoogleBtn({ label, big }) {
  return (0, _.jsxs)(`button`, {
    type: `button`,
    onClick: QDX_signIn,
    className: `qdx-gbtn` + (big ? ` qdx-gbtn-big` : ``),
    children: [(0, _.jsx)(QDX_GLogo, {}), (0, _.jsx)(`span`, { children: label || `Continue with Google` })],
  });
}
function QDX_AuthMenu() {
  let a = QDX_useAuth(),
    [open, setOpen] = (0, l.useState)(!1),
    ref = (0, l.useRef)(null);
  (0, l.useEffect)(() => {
    if (!open) return;
    let f = (e) => {
      ref.current && !ref.current.contains(e.target) && setOpen(!1);
    };
    document.addEventListener(`mousedown`, f);
    document.addEventListener(`touchstart`, f);
    return () => {
      document.removeEventListener(`mousedown`, f);
      document.removeEventListener(`touchstart`, f);
    };
  }, [open]);
  if (!a.ready) return null;
  let u = a.user;
  if (!u) return (0, _.jsx)(`button`, { type: `button`, className: `qdx-signin`, onClick: QDX_signIn, children: `Sign in` });
  let ini = (u.name || u.email || `?`).trim().charAt(0).toUpperCase();
  return (0, _.jsxs)(`div`, {
    className: `qdx-menu`,
    ref,
    children: [
      (0, _.jsx)(`button`, {
        type: `button`,
        className: `qdx-avatar`,
        "aria-label": `Account menu`,
        "aria-expanded": open,
        onClick: () => setOpen(!open),
        children: u.picture ? (0, _.jsx)(`img`, { src: u.picture, alt: ``, referrerPolicy: `no-referrer` }) : ini,
      }),
      open &&
        (0, _.jsxs)(`div`, {
          className: `qdx-pop card`,
          role: `menu`,
          children: [
            (0, _.jsxs)(`div`, {
              className: `qdx-who`,
              children: [(0, _.jsx)(`strong`, { children: u.name }), (0, _.jsx)(`span`, { children: u.email })],
            }),
            (0, _.jsx)(`a`, { href: `/audio/`, role: `menuitem`, children: `Audio Studio` }),
            u.isAdmin && (0, _.jsx)(`a`, { href: `/admin`, role: `menuitem`, children: `Admin panel` }),
            (0, _.jsx)(`button`, { type: `button`, role: `menuitem`, onClick: QDX_signOut, children: `Sign out` }),
          ],
        }),
    ],
  });
}
function QDX_LoginModal({ open, onClose, message }) {
  let a = QDX_useAuth();
  if (!open || a.user) return null;
  return (0, _.jsx)(`div`, {
    className: `qdx-ov`,
    role: `dialog`,
    "aria-modal": `true`,
    "aria-label": `Sign in`,
    onClick: (e) => e.target === e.currentTarget && onClose(),
    children: (0, _.jsxs)(`div`, {
      className: `card qdx-modal`,
      children: [
        (0, _.jsx)(`h2`, { className: `font-display`, children: `Sign in to create captions` }),
        (0, _.jsx)(`p`, {
          className: `text-mute`,
          children: `Continue with Google to generate captions. Your recent projects are saved to your account, so you can open them on any device you sign in on.`,
        }),
        message && (0, _.jsx)(`p`, { className: `qdx-err`, role: `alert`, children: message }),
        a.cfg && a.cfg.auth === !1 && (0, _.jsx)(`p`, { className: `qdx-err`, role: `alert`, children: `Sign-in is not available right now. Please try again later.` }),
        (0, _.jsx)(QDX_GoogleBtn, { big: !0 }),
        (0, _.jsx)(`p`, {
          className: `qdx-fine`,
          children: `We receive your name, email and profile photo from Google, and we log when you sign in. Your video file never leaves your device. Only its audio is sent securely to be transcribed.`,
        }),
        (0, _.jsx)(`button`, { type: `button`, className: `btn btn-sm`, onClick: onClose, children: `Not now` }),
      ],
    }),
  });
}
function QDX_EnginePicker({ engine, setEngine, cfg }) {
  let ok = !!(cfg && cfg.transcribe),
    cur = ok ? engine : `local`,
    opt = (id, title, note, dis) =>
      (0, _.jsxs)(`button`, {
        type: `button`,
        role: `radio`,
        "aria-checked": cur === id,
        disabled: dis,
        onClick: () => !dis && setEngine(id),
        className: `card p-3 text-left ${cur === id ? `!border-accent ring-1 ring-accent` : ``}`,
        style: { display: `flex`, flexDirection: `column`, justifyContent: `flex-start`, ...(dis ? { opacity: 0.55 } : {}) },
        children: [(0, _.jsx)(`span`, { className: `font-semibold`, children: title }), (0, _.jsx)(`span`, { className: `block text-xs text-mute`, children: note })],
      });
  return (0, _.jsxs)(`div`, {
    children: [
      (0, _.jsx)(`p`, { className: `label mb-2`, children: `Transcription engine` }),
      (0, _.jsxs)(`div`, {
        className: `grid gap-2 sm:grid-cols-2`,
        role: `radiogroup`,
        "aria-label": `Transcription engine`,
        children: [
          opt(`cloud`, `Studio AI (recommended)`, ok ? `Most accurate spelling for Urdu, Hindi and English. Fast on any device. Only the audio is sent, securely.` : `Not set up on this site yet.`, !ok),
          opt(`local`, `On this device (offline)`, `Whisper runs in this tab. Nothing is sent anywhere, but spelling is less accurate and the first run downloads a model.`, !1),
        ],
      }),
    ],
  });
}
function QDX_AudioPromo() {
  return (0, _.jsxs)(`a`, {
    href: `/audio/`,
    className: `qdx-promo card`,
    children: [
      (0, _.jsx)(`span`, { className: `qdx-promo-ic`, "aria-hidden": `true`, children: `♪` }),
      (0, _.jsxs)(`span`, {
        children: [
          (0, _.jsx)(`strong`, { children: `New: Audio Studio` }),
          (0, _.jsx)(`span`, { className: `text-mute`, children: ` Clean noise, remove echo, polish the voice and add effects. Free and private, it runs in your browser.` }),
        ],
      }),
      (0, _.jsx)(`span`, { className: `btn btn-sm`, children: `Open` }),
    ],
  });
}
var QDX_authErrors = {
  cancelled: `Sign-in was cancelled.`,
  state: `Sign-in expired. Please try again.`,
  token: `Google sign-in failed. Please try again.`,
  email: `Your Google email is not verified.`,
  blocked: `This account has been blocked.`,
  not_configured: `Sign-in is not available right now.`,
};

QDA.started = !0;
QDX_loadMe();
QDX_track(`pageview`);
(0, u.createRoot)(document.getElementById(`root`)).render(
  (0, _.jsx)(l.StrictMode, {
    children: (0, _.jsx)(x, {
      children: (0, _.jsx)(Ao, { children: (0, _.jsx)(To, {}) }),
    }),
  }),
);
export { ko as t };
