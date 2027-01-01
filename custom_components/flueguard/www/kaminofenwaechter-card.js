function Zf(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var Li = { exports: {} }, X = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Aa;
function Jf() {
  if (Aa) return X;
  Aa = 1;
  var h = Symbol.for("react.element"), v = Symbol.for("react.portal"), f = Symbol.for("react.fragment"), C = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), B = Symbol.for("react.provider"), A = Symbol.for("react.context"), N = Symbol.for("react.forward_ref"), R = Symbol.for("react.suspense"), G = Symbol.for("react.memo"), U = Symbol.for("react.lazy"), W = Symbol.iterator;
  function Q(c) {
    return c === null || typeof c != "object" ? null : (c = W && c[W] || c["@@iterator"], typeof c == "function" ? c : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, K = Object.assign, H = {};
  function V(c, w, Y) {
    this.props = c, this.context = w, this.refs = H, this.updater = Y || M;
  }
  V.prototype.isReactComponent = {}, V.prototype.setState = function(c, w) {
    if (typeof c != "object" && typeof c != "function" && c != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, c, w, "setState");
  }, V.prototype.forceUpdate = function(c) {
    this.updater.enqueueForceUpdate(this, c, "forceUpdate");
  };
  function Ee() {
  }
  Ee.prototype = V.prototype;
  function ye(c, w, Y) {
    this.props = c, this.context = w, this.refs = H, this.updater = Y || M;
  }
  var oe = ye.prototype = new Ee();
  oe.constructor = ye, K(oe, V.prototype), oe.isPureReactComponent = !0;
  var J = Array.isArray, ie = Object.prototype.hasOwnProperty, se = { current: null }, ue = { key: !0, ref: !0, __self: !0, __source: !0 };
  function fe(c, w, Y) {
    var Z, b = {}, ee = null, ae = null;
    if (w != null) for (Z in w.ref !== void 0 && (ae = w.ref), w.key !== void 0 && (ee = "" + w.key), w) ie.call(w, Z) && !ue.hasOwnProperty(Z) && (b[Z] = w[Z]);
    var re = arguments.length - 2;
    if (re === 1) b.children = Y;
    else if (1 < re) {
      for (var me = Array(re), qe = 0; qe < re; qe++) me[qe] = arguments[qe + 2];
      b.children = me;
    }
    if (c && c.defaultProps) for (Z in re = c.defaultProps, re) b[Z] === void 0 && (b[Z] = re[Z]);
    return { $$typeof: h, type: c, key: ee, ref: ae, props: b, _owner: se.current };
  }
  function Xe(c, w) {
    return { $$typeof: h, type: c.type, key: w, ref: c.ref, props: c.props, _owner: c._owner };
  }
  function He(c) {
    return typeof c == "object" && c !== null && c.$$typeof === h;
  }
  function Le(c) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + c.replace(/[=:]/g, function(Y) {
      return w[Y];
    });
  }
  var Be = /\/+/g;
  function Ae(c, w) {
    return typeof c == "object" && c !== null && c.key != null ? Le("" + c.key) : w.toString(36);
  }
  function Ze(c, w, Y, Z, b) {
    var ee = typeof c;
    (ee === "undefined" || ee === "boolean") && (c = null);
    var ae = !1;
    if (c === null) ae = !0;
    else switch (ee) {
      case "string":
      case "number":
        ae = !0;
        break;
      case "object":
        switch (c.$$typeof) {
          case h:
          case v:
            ae = !0;
        }
    }
    if (ae) return ae = c, b = b(ae), c = Z === "" ? "." + Ae(ae, 0) : Z, J(b) ? (Y = "", c != null && (Y = c.replace(Be, "$&/") + "/"), Ze(b, w, Y, "", function(qe) {
      return qe;
    })) : b != null && (He(b) && (b = Xe(b, Y + (!b.key || ae && ae.key === b.key ? "" : ("" + b.key).replace(Be, "$&/") + "/") + c)), w.push(b)), 1;
    if (ae = 0, Z = Z === "" ? "." : Z + ":", J(c)) for (var re = 0; re < c.length; re++) {
      ee = c[re];
      var me = Z + Ae(ee, re);
      ae += Ze(ee, w, Y, me, b);
    }
    else if (me = Q(c), typeof me == "function") for (c = me.call(c), re = 0; !(ee = c.next()).done; ) ee = ee.value, me = Z + Ae(ee, re++), ae += Ze(ee, w, Y, me, b);
    else if (ee === "object") throw w = String(c), Error("Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead.");
    return ae;
  }
  function Je(c, w, Y) {
    if (c == null) return c;
    var Z = [], b = 0;
    return Ze(c, Z, "", "", function(ee) {
      return w.call(Y, ee, b++);
    }), Z;
  }
  function Oe(c) {
    if (c._status === -1) {
      var w = c._result;
      w = w(), w.then(function(Y) {
        (c._status === 0 || c._status === -1) && (c._status = 1, c._result = Y);
      }, function(Y) {
        (c._status === 0 || c._status === -1) && (c._status = 2, c._result = Y);
      }), c._status === -1 && (c._status = 0, c._result = w);
    }
    if (c._status === 1) return c._result.default;
    throw c._result;
  }
  var ne = { current: null }, E = { transition: null }, F = { ReactCurrentDispatcher: ne, ReactCurrentBatchConfig: E, ReactCurrentOwner: se };
  function j() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return X.Children = { map: Je, forEach: function(c, w, Y) {
    Je(c, function() {
      w.apply(this, arguments);
    }, Y);
  }, count: function(c) {
    var w = 0;
    return Je(c, function() {
      w++;
    }), w;
  }, toArray: function(c) {
    return Je(c, function(w) {
      return w;
    }) || [];
  }, only: function(c) {
    if (!He(c)) throw Error("React.Children.only expected to receive a single React element child.");
    return c;
  } }, X.Component = V, X.Fragment = f, X.Profiler = _, X.PureComponent = ye, X.StrictMode = C, X.Suspense = R, X.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = F, X.act = j, X.cloneElement = function(c, w, Y) {
    if (c == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + c + ".");
    var Z = K({}, c.props), b = c.key, ee = c.ref, ae = c._owner;
    if (w != null) {
      if (w.ref !== void 0 && (ee = w.ref, ae = se.current), w.key !== void 0 && (b = "" + w.key), c.type && c.type.defaultProps) var re = c.type.defaultProps;
      for (me in w) ie.call(w, me) && !ue.hasOwnProperty(me) && (Z[me] = w[me] === void 0 && re !== void 0 ? re[me] : w[me]);
    }
    var me = arguments.length - 2;
    if (me === 1) Z.children = Y;
    else if (1 < me) {
      re = Array(me);
      for (var qe = 0; qe < me; qe++) re[qe] = arguments[qe + 2];
      Z.children = re;
    }
    return { $$typeof: h, type: c.type, key: b, ref: ee, props: Z, _owner: ae };
  }, X.createContext = function(c) {
    return c = { $$typeof: A, _currentValue: c, _currentValue2: c, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, c.Provider = { $$typeof: B, _context: c }, c.Consumer = c;
  }, X.createElement = fe, X.createFactory = function(c) {
    var w = fe.bind(null, c);
    return w.type = c, w;
  }, X.createRef = function() {
    return { current: null };
  }, X.forwardRef = function(c) {
    return { $$typeof: N, render: c };
  }, X.isValidElement = He, X.lazy = function(c) {
    return { $$typeof: U, _payload: { _status: -1, _result: c }, _init: Oe };
  }, X.memo = function(c, w) {
    return { $$typeof: G, type: c, compare: w === void 0 ? null : w };
  }, X.startTransition = function(c) {
    var w = E.transition;
    E.transition = {};
    try {
      c();
    } finally {
      E.transition = w;
    }
  }, X.unstable_act = j, X.useCallback = function(c, w) {
    return ne.current.useCallback(c, w);
  }, X.useContext = function(c) {
    return ne.current.useContext(c);
  }, X.useDebugValue = function() {
  }, X.useDeferredValue = function(c) {
    return ne.current.useDeferredValue(c);
  }, X.useEffect = function(c, w) {
    return ne.current.useEffect(c, w);
  }, X.useId = function() {
    return ne.current.useId();
  }, X.useImperativeHandle = function(c, w, Y) {
    return ne.current.useImperativeHandle(c, w, Y);
  }, X.useInsertionEffect = function(c, w) {
    return ne.current.useInsertionEffect(c, w);
  }, X.useLayoutEffect = function(c, w) {
    return ne.current.useLayoutEffect(c, w);
  }, X.useMemo = function(c, w) {
    return ne.current.useMemo(c, w);
  }, X.useReducer = function(c, w, Y) {
    return ne.current.useReducer(c, w, Y);
  }, X.useRef = function(c) {
    return ne.current.useRef(c);
  }, X.useState = function(c) {
    return ne.current.useState(c);
  }, X.useSyncExternalStore = function(c, w, Y) {
    return ne.current.useSyncExternalStore(c, w, Y);
  }, X.useTransition = function() {
    return ne.current.useTransition();
  }, X.version = "18.3.1", X;
}
var $a;
function Hi() {
  return $a || ($a = 1, Li.exports = Jf()), Li.exports;
}
var Se = Hi();
const Xa = /* @__PURE__ */ Zf(Se);
var Il = {}, Oi = { exports: {} }, Ye = {}, Mi = { exports: {} }, Fi = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ua;
function qf() {
  return Ua || (Ua = 1, (function(h) {
    function v(E, F) {
      var j = E.length;
      E.push(F);
      e: for (; 0 < j; ) {
        var c = j - 1 >>> 1, w = E[c];
        if (0 < _(w, F)) E[c] = F, E[j] = w, j = c;
        else break e;
      }
    }
    function f(E) {
      return E.length === 0 ? null : E[0];
    }
    function C(E) {
      if (E.length === 0) return null;
      var F = E[0], j = E.pop();
      if (j !== F) {
        E[0] = j;
        e: for (var c = 0, w = E.length, Y = w >>> 1; c < Y; ) {
          var Z = 2 * (c + 1) - 1, b = E[Z], ee = Z + 1, ae = E[ee];
          if (0 > _(b, j)) ee < w && 0 > _(ae, b) ? (E[c] = ae, E[ee] = j, c = ee) : (E[c] = b, E[Z] = j, c = Z);
          else if (ee < w && 0 > _(ae, j)) E[c] = ae, E[ee] = j, c = ee;
          else break e;
        }
      }
      return F;
    }
    function _(E, F) {
      var j = E.sortIndex - F.sortIndex;
      return j !== 0 ? j : E.id - F.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var B = performance;
      h.unstable_now = function() {
        return B.now();
      };
    } else {
      var A = Date, N = A.now();
      h.unstable_now = function() {
        return A.now() - N;
      };
    }
    var R = [], G = [], U = 1, W = null, Q = 3, M = !1, K = !1, H = !1, V = typeof setTimeout == "function" ? setTimeout : null, Ee = typeof clearTimeout == "function" ? clearTimeout : null, ye = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function oe(E) {
      for (var F = f(G); F !== null; ) {
        if (F.callback === null) C(G);
        else if (F.startTime <= E) C(G), F.sortIndex = F.expirationTime, v(R, F);
        else break;
        F = f(G);
      }
    }
    function J(E) {
      if (H = !1, oe(E), !K) if (f(R) !== null) K = !0, Oe(ie);
      else {
        var F = f(G);
        F !== null && ne(J, F.startTime - E);
      }
    }
    function ie(E, F) {
      K = !1, H && (H = !1, Ee(fe), fe = -1), M = !0;
      var j = Q;
      try {
        for (oe(F), W = f(R); W !== null && (!(W.expirationTime > F) || E && !Le()); ) {
          var c = W.callback;
          if (typeof c == "function") {
            W.callback = null, Q = W.priorityLevel;
            var w = c(W.expirationTime <= F);
            F = h.unstable_now(), typeof w == "function" ? W.callback = w : W === f(R) && C(R), oe(F);
          } else C(R);
          W = f(R);
        }
        if (W !== null) var Y = !0;
        else {
          var Z = f(G);
          Z !== null && ne(J, Z.startTime - F), Y = !1;
        }
        return Y;
      } finally {
        W = null, Q = j, M = !1;
      }
    }
    var se = !1, ue = null, fe = -1, Xe = 5, He = -1;
    function Le() {
      return !(h.unstable_now() - He < Xe);
    }
    function Be() {
      if (ue !== null) {
        var E = h.unstable_now();
        He = E;
        var F = !0;
        try {
          F = ue(!0, E);
        } finally {
          F ? Ae() : (se = !1, ue = null);
        }
      } else se = !1;
    }
    var Ae;
    if (typeof ye == "function") Ae = function() {
      ye(Be);
    };
    else if (typeof MessageChannel < "u") {
      var Ze = new MessageChannel(), Je = Ze.port2;
      Ze.port1.onmessage = Be, Ae = function() {
        Je.postMessage(null);
      };
    } else Ae = function() {
      V(Be, 0);
    };
    function Oe(E) {
      ue = E, se || (se = !0, Ae());
    }
    function ne(E, F) {
      fe = V(function() {
        E(h.unstable_now());
      }, F);
    }
    h.unstable_IdlePriority = 5, h.unstable_ImmediatePriority = 1, h.unstable_LowPriority = 4, h.unstable_NormalPriority = 3, h.unstable_Profiling = null, h.unstable_UserBlockingPriority = 2, h.unstable_cancelCallback = function(E) {
      E.callback = null;
    }, h.unstable_continueExecution = function() {
      K || M || (K = !0, Oe(ie));
    }, h.unstable_forceFrameRate = function(E) {
      0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Xe = 0 < E ? Math.floor(1e3 / E) : 5;
    }, h.unstable_getCurrentPriorityLevel = function() {
      return Q;
    }, h.unstable_getFirstCallbackNode = function() {
      return f(R);
    }, h.unstable_next = function(E) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = Q;
      }
      var j = Q;
      Q = F;
      try {
        return E();
      } finally {
        Q = j;
      }
    }, h.unstable_pauseExecution = function() {
    }, h.unstable_requestPaint = function() {
    }, h.unstable_runWithPriority = function(E, F) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var j = Q;
      Q = E;
      try {
        return F();
      } finally {
        Q = j;
      }
    }, h.unstable_scheduleCallback = function(E, F, j) {
      var c = h.unstable_now();
      switch (typeof j == "object" && j !== null ? (j = j.delay, j = typeof j == "number" && 0 < j ? c + j : c) : j = c, E) {
        case 1:
          var w = -1;
          break;
        case 2:
          w = 250;
          break;
        case 5:
          w = 1073741823;
          break;
        case 4:
          w = 1e4;
          break;
        default:
          w = 5e3;
      }
      return w = j + w, E = { id: U++, callback: F, priorityLevel: E, startTime: j, expirationTime: w, sortIndex: -1 }, j > c ? (E.sortIndex = j, v(G, E), f(R) === null && E === f(G) && (H ? (Ee(fe), fe = -1) : H = !0, ne(J, j - c))) : (E.sortIndex = w, v(R, E), K || M || (K = !0, Oe(ie))), E;
    }, h.unstable_shouldYield = Le, h.unstable_wrapCallback = function(E) {
      var F = Q;
      return function() {
        var j = Q;
        Q = F;
        try {
          return E.apply(this, arguments);
        } finally {
          Q = j;
        }
      };
    };
  })(Fi)), Fi;
}
var Ha;
function bf() {
  return Ha || (Ha = 1, Mi.exports = qf()), Mi.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ba;
function ed() {
  if (Ba) return Ye;
  Ba = 1;
  var h = Hi(), v = bf();
  function f(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var C = /* @__PURE__ */ new Set(), _ = {};
  function B(e, t) {
    A(e, t), A(e + "Capture", t);
  }
  function A(e, t) {
    for (_[e] = t, e = 0; e < t.length; e++) C.add(t[e]);
  }
  var N = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), R = Object.prototype.hasOwnProperty, G = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, U = {}, W = {};
  function Q(e) {
    return R.call(W, e) ? !0 : R.call(U, e) ? !1 : G.test(e) ? W[e] = !0 : (U[e] = !0, !1);
  }
  function M(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function K(e, t, n, r) {
    if (t === null || typeof t > "u" || M(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function H(e, t, n, r, l, o, i) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
  }
  var V = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    V[e] = new H(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    V[t] = new H(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    V[e] = new H(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    V[e] = new H(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    V[e] = new H(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    V[e] = new H(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    V[e] = new H(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    V[e] = new H(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    V[e] = new H(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var Ee = /[\-:]([a-z])/g;
  function ye(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      Ee,
      ye
    );
    V[t] = new H(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Ee, ye);
    V[t] = new H(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Ee, ye);
    V[t] = new H(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    V[e] = new H(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), V.xlinkHref = new H("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    V[e] = new H(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function oe(e, t, n, r) {
    var l = V.hasOwnProperty(t) ? V[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (K(t, n, l, r) && (n = null), r || l === null ? Q(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var J = h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ie = Symbol.for("react.element"), se = Symbol.for("react.portal"), ue = Symbol.for("react.fragment"), fe = Symbol.for("react.strict_mode"), Xe = Symbol.for("react.profiler"), He = Symbol.for("react.provider"), Le = Symbol.for("react.context"), Be = Symbol.for("react.forward_ref"), Ae = Symbol.for("react.suspense"), Ze = Symbol.for("react.suspense_list"), Je = Symbol.for("react.memo"), Oe = Symbol.for("react.lazy"), ne = Symbol.for("react.offscreen"), E = Symbol.iterator;
  function F(e) {
    return e === null || typeof e != "object" ? null : (e = E && e[E] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var j = Object.assign, c;
  function w(e) {
    if (c === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      c = t && t[1] || "";
    }
    return `
` + c + e;
  }
  var Y = !1;
  function Z(e, t) {
    if (!e || Y) return "";
    Y = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (m) {
          var r = m;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (m) {
          r = m;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (m) {
          r = m;
        }
        e();
      }
    } catch (m) {
      if (m && r && typeof m.stack == "string") {
        for (var l = m.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, u = o.length - 1; 1 <= i && 0 <= u && l[i] !== o[u]; ) u--;
        for (; 1 <= i && 0 <= u; i--, u--) if (l[i] !== o[u]) {
          if (i !== 1 || u !== 1)
            do
              if (i--, u--, 0 > u || l[i] !== o[u]) {
                var s = `
` + l[i].replace(" at new ", " at ");
                return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
              }
            while (1 <= i && 0 <= u);
          break;
        }
      }
    } finally {
      Y = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? w(e) : "";
  }
  function b(e) {
    switch (e.tag) {
      case 5:
        return w(e.type);
      case 16:
        return w("Lazy");
      case 13:
        return w("Suspense");
      case 19:
        return w("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = Z(e.type, !1), e;
      case 11:
        return e = Z(e.type.render, !1), e;
      case 1:
        return e = Z(e.type, !0), e;
      default:
        return "";
    }
  }
  function ee(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case se:
        return "Portal";
      case Xe:
        return "Profiler";
      case fe:
        return "StrictMode";
      case Ae:
        return "Suspense";
      case Ze:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Le:
        return (e.displayName || "Context") + ".Consumer";
      case He:
        return (e._context.displayName || "Context") + ".Provider";
      case Be:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Je:
        return t = e.displayName || null, t !== null ? t : ee(e.type) || "Memo";
      case Oe:
        t = e._payload, e = e._init;
        try {
          return ee(e(t));
        } catch {
        }
    }
    return null;
  }
  function ae(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ee(t);
      case 8:
        return t === fe ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function re(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function me(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function qe(e) {
    var t = me(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(i) {
        r = "" + i, o.call(this, i);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(i) {
        r = "" + i;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function zr(e) {
    e._valueTracker || (e._valueTracker = qe(e));
  }
  function Vi(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = me(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Pr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Al(e, t) {
    var n = t.checked;
    return j({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Qi(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = re(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ki(e, t) {
    t = t.checked, t != null && oe(e, "checked", t, !1);
  }
  function $l(e, t) {
    Ki(e, t);
    var n = re(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Ul(e, t.type, n) : t.hasOwnProperty("defaultValue") && Ul(e, t.type, re(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Gi(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Ul(e, t, n) {
    (t !== "number" || Pr(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var In = Array.isArray;
  function fn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + re(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Hl(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(f(91));
    return j({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Yi(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(f(92));
        if (In(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: re(n) };
  }
  function Xi(e, t) {
    var n = re(t.value), r = re(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Zi(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ji(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Bl(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ji(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var jr, qi = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (jr = jr || document.createElement("div"), jr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = jr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function An(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var $n = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, ba = ["Webkit", "ms", "Moz", "O"];
  Object.keys($n).forEach(function(e) {
    ba.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), $n[t] = $n[e];
    });
  });
  function bi(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || $n.hasOwnProperty(e) && $n[e] ? ("" + t).trim() : t + "px";
  }
  function eu(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = bi(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var ec = j({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Wl(e, t) {
    if (t) {
      if (ec[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(f(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(f(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(f(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(f(62));
    }
  }
  function Vl(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ql = null;
  function Kl(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Gl = null, dn = null, pn = null;
  function tu(e) {
    if (e = ur(e)) {
      if (typeof Gl != "function") throw Error(f(280));
      var t = e.stateNode;
      t && (t = qr(t), Gl(e.stateNode, e.type, t));
    }
  }
  function nu(e) {
    dn ? pn ? pn.push(e) : pn = [e] : dn = e;
  }
  function ru() {
    if (dn) {
      var e = dn, t = pn;
      if (pn = dn = null, tu(e), t) for (e = 0; e < t.length; e++) tu(t[e]);
    }
  }
  function lu(e, t) {
    return e(t);
  }
  function ou() {
  }
  var Yl = !1;
  function iu(e, t, n) {
    if (Yl) return e(t, n);
    Yl = !0;
    try {
      return lu(e, t, n);
    } finally {
      Yl = !1, (dn !== null || pn !== null) && (ou(), ru());
    }
  }
  function Un(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = qr(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(f(231, t, typeof n));
    return n;
  }
  var Xl = !1;
  if (N) try {
    var Hn = {};
    Object.defineProperty(Hn, "passive", { get: function() {
      Xl = !0;
    } }), window.addEventListener("test", Hn, Hn), window.removeEventListener("test", Hn, Hn);
  } catch {
    Xl = !1;
  }
  function tc(e, t, n, r, l, o, i, u, s) {
    var m = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, m);
    } catch (k) {
      this.onError(k);
    }
  }
  var Bn = !1, Rr = null, Tr = !1, Zl = null, nc = { onError: function(e) {
    Bn = !0, Rr = e;
  } };
  function rc(e, t, n, r, l, o, i, u, s) {
    Bn = !1, Rr = null, tc.apply(nc, arguments);
  }
  function lc(e, t, n, r, l, o, i, u, s) {
    if (rc.apply(this, arguments), Bn) {
      if (Bn) {
        var m = Rr;
        Bn = !1, Rr = null;
      } else throw Error(f(198));
      Tr || (Tr = !0, Zl = m);
    }
  }
  function Zt(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function uu(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function su(e) {
    if (Zt(e) !== e) throw Error(f(188));
  }
  function oc(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Zt(e), t === null) throw Error(f(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return su(l), e;
          if (o === r) return su(l), t;
          o = o.sibling;
        }
        throw Error(f(188));
      }
      if (n.return !== r.return) n = l, r = o;
      else {
        for (var i = !1, u = l.child; u; ) {
          if (u === n) {
            i = !0, n = l, r = o;
            break;
          }
          if (u === r) {
            i = !0, r = l, n = o;
            break;
          }
          u = u.sibling;
        }
        if (!i) {
          for (u = o.child; u; ) {
            if (u === n) {
              i = !0, n = o, r = l;
              break;
            }
            if (u === r) {
              i = !0, r = o, n = l;
              break;
            }
            u = u.sibling;
          }
          if (!i) throw Error(f(189));
        }
      }
      if (n.alternate !== r) throw Error(f(190));
    }
    if (n.tag !== 3) throw Error(f(188));
    return n.stateNode.current === n ? e : t;
  }
  function au(e) {
    return e = oc(e), e !== null ? cu(e) : null;
  }
  function cu(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = cu(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var fu = v.unstable_scheduleCallback, du = v.unstable_cancelCallback, ic = v.unstable_shouldYield, uc = v.unstable_requestPaint, ke = v.unstable_now, sc = v.unstable_getCurrentPriorityLevel, Jl = v.unstable_ImmediatePriority, pu = v.unstable_UserBlockingPriority, Lr = v.unstable_NormalPriority, ac = v.unstable_LowPriority, mu = v.unstable_IdlePriority, Or = null, vt = null;
  function cc(e) {
    if (vt && typeof vt.onCommitFiberRoot == "function") try {
      vt.onCommitFiberRoot(Or, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var at = Math.clz32 ? Math.clz32 : pc, fc = Math.log, dc = Math.LN2;
  function pc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (fc(e) / dc | 0) | 0;
  }
  var Mr = 64, Fr = 4194304;
  function Wn(e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Dr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
    if (i !== 0) {
      var u = i & ~l;
      u !== 0 ? r = Wn(u) : (o &= i, o !== 0 && (r = Wn(o)));
    } else i = n & ~l, i !== 0 ? r = Wn(i) : o !== 0 && (r = Wn(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - at(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function mc(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function hc(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var i = 31 - at(o), u = 1 << i, s = l[i];
      s === -1 ? ((u & n) === 0 || (u & r) !== 0) && (l[i] = mc(u, t)) : s <= t && (e.expiredLanes |= u), o &= ~u;
    }
  }
  function ql(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function hu() {
    var e = Mr;
    return Mr <<= 1, (Mr & 4194240) === 0 && (Mr = 64), e;
  }
  function bl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Vn(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - at(t), e[t] = n;
  }
  function vc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - at(n), o = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function eo(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - at(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var le = 0;
  function vu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var gu, to, yu, wu, ku, no = !1, Ir = [], Tt = null, Lt = null, Ot = null, Qn = /* @__PURE__ */ new Map(), Kn = /* @__PURE__ */ new Map(), Mt = [], gc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function xu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Tt = null;
        break;
      case "dragenter":
      case "dragleave":
        Lt = null;
        break;
      case "mouseover":
      case "mouseout":
        Ot = null;
        break;
      case "pointerover":
      case "pointerout":
        Qn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Kn.delete(t.pointerId);
    }
  }
  function Gn(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = ur(t), t !== null && to(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function yc(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Tt = Gn(Tt, e, t, n, r, l), !0;
      case "dragenter":
        return Lt = Gn(Lt, e, t, n, r, l), !0;
      case "mouseover":
        return Ot = Gn(Ot, e, t, n, r, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return Qn.set(o, Gn(Qn.get(o) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, Kn.set(o, Gn(Kn.get(o) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function Su(e) {
    var t = Jt(e.target);
    if (t !== null) {
      var n = Zt(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = uu(n), t !== null) {
            e.blockedOn = t, ku(e.priority, function() {
              yu(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ar(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = lo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ql = r, n.target.dispatchEvent(r), Ql = null;
      } else return t = ur(n), t !== null && to(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function _u(e, t, n) {
    Ar(e) && n.delete(t);
  }
  function wc() {
    no = !1, Tt !== null && Ar(Tt) && (Tt = null), Lt !== null && Ar(Lt) && (Lt = null), Ot !== null && Ar(Ot) && (Ot = null), Qn.forEach(_u), Kn.forEach(_u);
  }
  function Yn(e, t) {
    e.blockedOn === t && (e.blockedOn = null, no || (no = !0, v.unstable_scheduleCallback(v.unstable_NormalPriority, wc)));
  }
  function Xn(e) {
    function t(l) {
      return Yn(l, e);
    }
    if (0 < Ir.length) {
      Yn(Ir[0], e);
      for (var n = 1; n < Ir.length; n++) {
        var r = Ir[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Tt !== null && Yn(Tt, e), Lt !== null && Yn(Lt, e), Ot !== null && Yn(Ot, e), Qn.forEach(t), Kn.forEach(t), n = 0; n < Mt.length; n++) r = Mt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Mt.length && (n = Mt[0], n.blockedOn === null); ) Su(n), n.blockedOn === null && Mt.shift();
  }
  var mn = J.ReactCurrentBatchConfig, $r = !0;
  function kc(e, t, n, r) {
    var l = le, o = mn.transition;
    mn.transition = null;
    try {
      le = 1, ro(e, t, n, r);
    } finally {
      le = l, mn.transition = o;
    }
  }
  function xc(e, t, n, r) {
    var l = le, o = mn.transition;
    mn.transition = null;
    try {
      le = 4, ro(e, t, n, r);
    } finally {
      le = l, mn.transition = o;
    }
  }
  function ro(e, t, n, r) {
    if ($r) {
      var l = lo(e, t, n, r);
      if (l === null) So(e, t, r, Ur, n), xu(e, r);
      else if (yc(l, e, t, n, r)) r.stopPropagation();
      else if (xu(e, r), t & 4 && -1 < gc.indexOf(e)) {
        for (; l !== null; ) {
          var o = ur(l);
          if (o !== null && gu(o), o = lo(e, t, n, r), o === null && So(e, t, r, Ur, n), o === l) break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else So(e, t, r, null, n);
    }
  }
  var Ur = null;
  function lo(e, t, n, r) {
    if (Ur = null, e = Kl(r), e = Jt(e), e !== null) if (t = Zt(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = uu(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ur = e, null;
  }
  function Eu(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (sc()) {
          case Jl:
            return 1;
          case pu:
            return 4;
          case Lr:
          case ac:
            return 16;
          case mu:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ft = null, oo = null, Hr = null;
  function Cu() {
    if (Hr) return Hr;
    var e, t = oo, n = t.length, r, l = "value" in Ft ? Ft.value : Ft.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var i = n - e;
    for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
    return Hr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Br(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Wr() {
    return !0;
  }
  function Nu() {
    return !1;
  }
  function be(e) {
    function t(n, r, l, o, i) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
      for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(o) : o[u]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Wr : Nu, this.isPropagationStopped = Nu, this;
    }
    return j(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Wr);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Wr);
    }, persist: function() {
    }, isPersistent: Wr }), t;
  }
  var hn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, io = be(hn), Zn = j({}, hn, { view: 0, detail: 0 }), Sc = be(Zn), uo, so, Jn, Vr = j({}, Zn, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: co, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Jn && (Jn && e.type === "mousemove" ? (uo = e.screenX - Jn.screenX, so = e.screenY - Jn.screenY) : so = uo = 0, Jn = e), uo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : so;
  } }), zu = be(Vr), _c = j({}, Vr, { dataTransfer: 0 }), Ec = be(_c), Cc = j({}, Zn, { relatedTarget: 0 }), ao = be(Cc), Nc = j({}, hn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), zc = be(Nc), Pc = j({}, hn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), jc = be(Pc), Rc = j({}, hn, { data: 0 }), Pu = be(Rc), Tc = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Lc = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Oc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Mc(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Oc[e]) ? !!t[e] : !1;
  }
  function co() {
    return Mc;
  }
  var Fc = j({}, Zn, { key: function(e) {
    if (e.key) {
      var t = Tc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Br(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Lc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: co, charCode: function(e) {
    return e.type === "keypress" ? Br(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Br(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Dc = be(Fc), Ic = j({}, Vr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ju = be(Ic), Ac = j({}, Zn, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: co }), $c = be(Ac), Uc = j({}, hn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Hc = be(Uc), Bc = j({}, Vr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Wc = be(Bc), Vc = [9, 13, 27, 32], fo = N && "CompositionEvent" in window, qn = null;
  N && "documentMode" in document && (qn = document.documentMode);
  var Qc = N && "TextEvent" in window && !qn, Ru = N && (!fo || qn && 8 < qn && 11 >= qn), Tu = " ", Lu = !1;
  function Ou(e, t) {
    switch (e) {
      case "keyup":
        return Vc.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Mu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var vn = !1;
  function Kc(e, t) {
    switch (e) {
      case "compositionend":
        return Mu(t);
      case "keypress":
        return t.which !== 32 ? null : (Lu = !0, Tu);
      case "textInput":
        return e = t.data, e === Tu && Lu ? null : e;
      default:
        return null;
    }
  }
  function Gc(e, t) {
    if (vn) return e === "compositionend" || !fo && Ou(e, t) ? (e = Cu(), Hr = oo = Ft = null, vn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Ru && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Yc = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Fu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Yc[e.type] : t === "textarea";
  }
  function Du(e, t, n, r) {
    nu(r), t = Xr(t, "onChange"), 0 < t.length && (n = new io("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var bn = null, er = null;
  function Xc(e) {
    es(e, 0);
  }
  function Qr(e) {
    var t = xn(e);
    if (Vi(t)) return e;
  }
  function Zc(e, t) {
    if (e === "change") return t;
  }
  var Iu = !1;
  if (N) {
    var po;
    if (N) {
      var mo = "oninput" in document;
      if (!mo) {
        var Au = document.createElement("div");
        Au.setAttribute("oninput", "return;"), mo = typeof Au.oninput == "function";
      }
      po = mo;
    } else po = !1;
    Iu = po && (!document.documentMode || 9 < document.documentMode);
  }
  function $u() {
    bn && (bn.detachEvent("onpropertychange", Uu), er = bn = null);
  }
  function Uu(e) {
    if (e.propertyName === "value" && Qr(er)) {
      var t = [];
      Du(t, er, e, Kl(e)), iu(Xc, t);
    }
  }
  function Jc(e, t, n) {
    e === "focusin" ? ($u(), bn = t, er = n, bn.attachEvent("onpropertychange", Uu)) : e === "focusout" && $u();
  }
  function qc(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Qr(er);
  }
  function bc(e, t) {
    if (e === "click") return Qr(t);
  }
  function ef(e, t) {
    if (e === "input" || e === "change") return Qr(t);
  }
  function tf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ct = typeof Object.is == "function" ? Object.is : tf;
  function tr(e, t) {
    if (ct(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!R.call(t, l) || !ct(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Hu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Bu(e, t) {
    var n = Hu(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Hu(n);
    }
  }
  function Wu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Wu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Vu() {
    for (var e = window, t = Pr(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Pr(e.document);
    }
    return t;
  }
  function ho(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function nf(e) {
    var t = Vu(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Wu(n.ownerDocument.documentElement, n)) {
      if (r !== null && ho(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(r.start, l);
          r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Bu(n, o);
          var i = Bu(
            n,
            r
          );
          l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var rf = N && "documentMode" in document && 11 >= document.documentMode, gn = null, vo = null, nr = null, go = !1;
  function Qu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    go || gn == null || gn !== Pr(r) || (r = gn, "selectionStart" in r && ho(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), nr && tr(nr, r) || (nr = r, r = Xr(vo, "onSelect"), 0 < r.length && (t = new io("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = gn)));
  }
  function Kr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var yn = { animationend: Kr("Animation", "AnimationEnd"), animationiteration: Kr("Animation", "AnimationIteration"), animationstart: Kr("Animation", "AnimationStart"), transitionend: Kr("Transition", "TransitionEnd") }, yo = {}, Ku = {};
  N && (Ku = document.createElement("div").style, "AnimationEvent" in window || (delete yn.animationend.animation, delete yn.animationiteration.animation, delete yn.animationstart.animation), "TransitionEvent" in window || delete yn.transitionend.transition);
  function Gr(e) {
    if (yo[e]) return yo[e];
    if (!yn[e]) return e;
    var t = yn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Ku) return yo[e] = t[n];
    return e;
  }
  var Gu = Gr("animationend"), Yu = Gr("animationiteration"), Xu = Gr("animationstart"), Zu = Gr("transitionend"), Ju = /* @__PURE__ */ new Map(), qu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Dt(e, t) {
    Ju.set(e, t), B(t, [e]);
  }
  for (var wo = 0; wo < qu.length; wo++) {
    var ko = qu[wo], lf = ko.toLowerCase(), of = ko[0].toUpperCase() + ko.slice(1);
    Dt(lf, "on" + of);
  }
  Dt(Gu, "onAnimationEnd"), Dt(Yu, "onAnimationIteration"), Dt(Xu, "onAnimationStart"), Dt("dblclick", "onDoubleClick"), Dt("focusin", "onFocus"), Dt("focusout", "onBlur"), Dt(Zu, "onTransitionEnd"), A("onMouseEnter", ["mouseout", "mouseover"]), A("onMouseLeave", ["mouseout", "mouseover"]), A("onPointerEnter", ["pointerout", "pointerover"]), A("onPointerLeave", ["pointerout", "pointerover"]), B("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), B("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), B("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), B("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), B("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), B("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var rr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), uf = new Set("cancel close invalid load scroll toggle".split(" ").concat(rr));
  function bu(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, lc(r, t, void 0, e), e.currentTarget = null;
  }
  function es(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var i = r.length - 1; 0 <= i; i--) {
          var u = r[i], s = u.instance, m = u.currentTarget;
          if (u = u.listener, s !== o && l.isPropagationStopped()) break e;
          bu(l, u, m), o = s;
        }
        else for (i = 0; i < r.length; i++) {
          if (u = r[i], s = u.instance, m = u.currentTarget, u = u.listener, s !== o && l.isPropagationStopped()) break e;
          bu(l, u, m), o = s;
        }
      }
    }
    if (Tr) throw e = Zl, Tr = !1, Zl = null, e;
  }
  function de(e, t) {
    var n = t[Po];
    n === void 0 && (n = t[Po] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (ts(t, e, 2, !1), n.add(r));
  }
  function xo(e, t, n) {
    var r = 0;
    t && (r |= 4), ts(n, e, r, t);
  }
  var Yr = "_reactListening" + Math.random().toString(36).slice(2);
  function lr(e) {
    if (!e[Yr]) {
      e[Yr] = !0, C.forEach(function(n) {
        n !== "selectionchange" && (uf.has(n) || xo(n, !1, e), xo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Yr] || (t[Yr] = !0, xo("selectionchange", !1, t));
    }
  }
  function ts(e, t, n, r) {
    switch (Eu(t)) {
      case 1:
        var l = kc;
        break;
      case 4:
        l = xc;
        break;
      default:
        l = ro;
    }
    n = l.bind(null, t, n, e), l = void 0, !Xl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function So(e, t, n, r, l) {
    var o = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var i = r.tag;
      if (i === 3 || i === 4) {
        var u = r.stateNode.containerInfo;
        if (u === l || u.nodeType === 8 && u.parentNode === l) break;
        if (i === 4) for (i = r.return; i !== null; ) {
          var s = i.tag;
          if ((s === 3 || s === 4) && (s = i.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
          i = i.return;
        }
        for (; u !== null; ) {
          if (i = Jt(u), i === null) return;
          if (s = i.tag, s === 5 || s === 6) {
            r = o = i;
            continue e;
          }
          u = u.parentNode;
        }
      }
      r = r.return;
    }
    iu(function() {
      var m = o, k = Kl(n), x = [];
      e: {
        var y = Ju.get(e);
        if (y !== void 0) {
          var z = io, T = e;
          switch (e) {
            case "keypress":
              if (Br(n) === 0) break e;
            case "keydown":
            case "keyup":
              z = Dc;
              break;
            case "focusin":
              T = "focus", z = ao;
              break;
            case "focusout":
              T = "blur", z = ao;
              break;
            case "beforeblur":
            case "afterblur":
              z = ao;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              z = zu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = Ec;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = $c;
              break;
            case Gu:
            case Yu:
            case Xu:
              z = zc;
              break;
            case Zu:
              z = Hc;
              break;
            case "scroll":
              z = Sc;
              break;
            case "wheel":
              z = Wc;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = jc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = ju;
          }
          var L = (t & 4) !== 0, xe = !L && e === "scroll", d = L ? y !== null ? y + "Capture" : null : y;
          L = [];
          for (var a = m, p; a !== null; ) {
            p = a;
            var S = p.stateNode;
            if (p.tag === 5 && S !== null && (p = S, d !== null && (S = Un(a, d), S != null && L.push(or(a, S, p)))), xe) break;
            a = a.return;
          }
          0 < L.length && (y = new z(y, T, null, n, k), x.push({ event: y, listeners: L }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (y = e === "mouseover" || e === "pointerover", z = e === "mouseout" || e === "pointerout", y && n !== Ql && (T = n.relatedTarget || n.fromElement) && (Jt(T) || T[xt])) break e;
          if ((z || y) && (y = k.window === k ? k : (y = k.ownerDocument) ? y.defaultView || y.parentWindow : window, z ? (T = n.relatedTarget || n.toElement, z = m, T = T ? Jt(T) : null, T !== null && (xe = Zt(T), T !== xe || T.tag !== 5 && T.tag !== 6) && (T = null)) : (z = null, T = m), z !== T)) {
            if (L = zu, S = "onMouseLeave", d = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (L = ju, S = "onPointerLeave", d = "onPointerEnter", a = "pointer"), xe = z == null ? y : xn(z), p = T == null ? y : xn(T), y = new L(S, a + "leave", z, n, k), y.target = xe, y.relatedTarget = p, S = null, Jt(k) === m && (L = new L(d, a + "enter", T, n, k), L.target = p, L.relatedTarget = xe, S = L), xe = S, z && T) t: {
              for (L = z, d = T, a = 0, p = L; p; p = wn(p)) a++;
              for (p = 0, S = d; S; S = wn(S)) p++;
              for (; 0 < a - p; ) L = wn(L), a--;
              for (; 0 < p - a; ) d = wn(d), p--;
              for (; a--; ) {
                if (L === d || d !== null && L === d.alternate) break t;
                L = wn(L), d = wn(d);
              }
              L = null;
            }
            else L = null;
            z !== null && ns(x, y, z, L, !1), T !== null && xe !== null && ns(x, xe, T, L, !0);
          }
        }
        e: {
          if (y = m ? xn(m) : window, z = y.nodeName && y.nodeName.toLowerCase(), z === "select" || z === "input" && y.type === "file") var O = Zc;
          else if (Fu(y)) if (Iu) O = ef;
          else {
            O = qc;
            var D = Jc;
          }
          else (z = y.nodeName) && z.toLowerCase() === "input" && (y.type === "checkbox" || y.type === "radio") && (O = bc);
          if (O && (O = O(e, m))) {
            Du(x, O, n, k);
            break e;
          }
          D && D(e, y, m), e === "focusout" && (D = y._wrapperState) && D.controlled && y.type === "number" && Ul(y, "number", y.value);
        }
        switch (D = m ? xn(m) : window, e) {
          case "focusin":
            (Fu(D) || D.contentEditable === "true") && (gn = D, vo = m, nr = null);
            break;
          case "focusout":
            nr = vo = gn = null;
            break;
          case "mousedown":
            go = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            go = !1, Qu(x, n, k);
            break;
          case "selectionchange":
            if (rf) break;
          case "keydown":
          case "keyup":
            Qu(x, n, k);
        }
        var I;
        if (fo) e: {
          switch (e) {
            case "compositionstart":
              var $ = "onCompositionStart";
              break e;
            case "compositionend":
              $ = "onCompositionEnd";
              break e;
            case "compositionupdate":
              $ = "onCompositionUpdate";
              break e;
          }
          $ = void 0;
        }
        else vn ? Ou(e, n) && ($ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && ($ = "onCompositionStart");
        $ && (Ru && n.locale !== "ko" && (vn || $ !== "onCompositionStart" ? $ === "onCompositionEnd" && vn && (I = Cu()) : (Ft = k, oo = "value" in Ft ? Ft.value : Ft.textContent, vn = !0)), D = Xr(m, $), 0 < D.length && ($ = new Pu($, e, null, n, k), x.push({ event: $, listeners: D }), I ? $.data = I : (I = Mu(n), I !== null && ($.data = I)))), (I = Qc ? Kc(e, n) : Gc(e, n)) && (m = Xr(m, "onBeforeInput"), 0 < m.length && (k = new Pu("onBeforeInput", "beforeinput", null, n, k), x.push({ event: k, listeners: m }), k.data = I));
      }
      es(x, t);
    });
  }
  function or(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Xr(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = Un(e, n), o != null && r.unshift(or(e, o, l)), o = Un(e, t), o != null && r.push(or(e, o, l))), e = e.return;
    }
    return r;
  }
  function wn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ns(e, t, n, r, l) {
    for (var o = t._reactName, i = []; n !== null && n !== r; ) {
      var u = n, s = u.alternate, m = u.stateNode;
      if (s !== null && s === r) break;
      u.tag === 5 && m !== null && (u = m, l ? (s = Un(n, o), s != null && i.unshift(or(n, s, u))) : l || (s = Un(n, o), s != null && i.push(or(n, s, u)))), n = n.return;
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var sf = /\r\n?/g, af = /\u0000|\uFFFD/g;
  function rs(e) {
    return (typeof e == "string" ? e : "" + e).replace(sf, `
`).replace(af, "");
  }
  function Zr(e, t, n) {
    if (t = rs(t), rs(e) !== t && n) throw Error(f(425));
  }
  function Jr() {
  }
  var _o = null, Eo = null;
  function Co(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var No = typeof setTimeout == "function" ? setTimeout : void 0, cf = typeof clearTimeout == "function" ? clearTimeout : void 0, ls = typeof Promise == "function" ? Promise : void 0, ff = typeof queueMicrotask == "function" ? queueMicrotask : typeof ls < "u" ? function(e) {
    return ls.resolve(null).then(e).catch(df);
  } : No;
  function df(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function zo(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Xn(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Xn(t);
  }
  function It(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function os(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var kn = Math.random().toString(36).slice(2), gt = "__reactFiber$" + kn, ir = "__reactProps$" + kn, xt = "__reactContainer$" + kn, Po = "__reactEvents$" + kn, pf = "__reactListeners$" + kn, mf = "__reactHandles$" + kn;
  function Jt(e) {
    var t = e[gt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[xt] || n[gt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = os(e); e !== null; ) {
          if (n = e[gt]) return n;
          e = os(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function ur(e) {
    return e = e[gt] || e[xt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function xn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(f(33));
  }
  function qr(e) {
    return e[ir] || null;
  }
  var jo = [], Sn = -1;
  function At(e) {
    return { current: e };
  }
  function pe(e) {
    0 > Sn || (e.current = jo[Sn], jo[Sn] = null, Sn--);
  }
  function ce(e, t) {
    Sn++, jo[Sn] = e.current, e.current = t;
  }
  var $t = {}, Me = At($t), We = At(!1), qt = $t;
  function _n(e, t) {
    var n = e.type.contextTypes;
    if (!n) return $t;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Ve(e) {
    return e = e.childContextTypes, e != null;
  }
  function br() {
    pe(We), pe(Me);
  }
  function is(e, t, n) {
    if (Me.current !== $t) throw Error(f(168));
    ce(Me, t), ce(We, n);
  }
  function us(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(f(108, ae(e) || "Unknown", l));
    return j({}, n, r);
  }
  function el(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || $t, qt = Me.current, ce(Me, e), ce(We, We.current), !0;
  }
  function ss(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(f(169));
    n ? (e = us(e, t, qt), r.__reactInternalMemoizedMergedChildContext = e, pe(We), pe(Me), ce(Me, e)) : pe(We), ce(We, n);
  }
  var St = null, tl = !1, Ro = !1;
  function as(e) {
    St === null ? St = [e] : St.push(e);
  }
  function hf(e) {
    tl = !0, as(e);
  }
  function Ut() {
    if (!Ro && St !== null) {
      Ro = !0;
      var e = 0, t = le;
      try {
        var n = St;
        for (le = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        St = null, tl = !1;
      } catch (l) {
        throw St !== null && (St = St.slice(e + 1)), fu(Jl, Ut), l;
      } finally {
        le = t, Ro = !1;
      }
    }
    return null;
  }
  var En = [], Cn = 0, nl = null, rl = 0, rt = [], lt = 0, bt = null, _t = 1, Et = "";
  function en(e, t) {
    En[Cn++] = rl, En[Cn++] = nl, nl = e, rl = t;
  }
  function cs(e, t, n) {
    rt[lt++] = _t, rt[lt++] = Et, rt[lt++] = bt, bt = e;
    var r = _t;
    e = Et;
    var l = 32 - at(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - at(t) + l;
    if (30 < o) {
      var i = l - l % 5;
      o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, _t = 1 << 32 - at(t) + l | n << l | r, Et = o + e;
    } else _t = 1 << o | n << l | r, Et = e;
  }
  function To(e) {
    e.return !== null && (en(e, 1), cs(e, 1, 0));
  }
  function Lo(e) {
    for (; e === nl; ) nl = En[--Cn], En[Cn] = null, rl = En[--Cn], En[Cn] = null;
    for (; e === bt; ) bt = rt[--lt], rt[lt] = null, Et = rt[--lt], rt[lt] = null, _t = rt[--lt], rt[lt] = null;
  }
  var et = null, tt = null, he = !1, ft = null;
  function fs(e, t) {
    var n = st(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function ds(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, et = e, tt = It(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, et = e, tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = bt !== null ? { id: _t, overflow: Et } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = st(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, et = e, tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Oo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Mo(e) {
    if (he) {
      var t = tt;
      if (t) {
        var n = t;
        if (!ds(e, t)) {
          if (Oo(e)) throw Error(f(418));
          t = It(n.nextSibling);
          var r = et;
          t && ds(e, t) ? fs(r, n) : (e.flags = e.flags & -4097 | 2, he = !1, et = e);
        }
      } else {
        if (Oo(e)) throw Error(f(418));
        e.flags = e.flags & -4097 | 2, he = !1, et = e;
      }
    }
  }
  function ps(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    et = e;
  }
  function ll(e) {
    if (e !== et) return !1;
    if (!he) return ps(e), he = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Co(e.type, e.memoizedProps)), t && (t = tt)) {
      if (Oo(e)) throw ms(), Error(f(418));
      for (; t; ) fs(e, t), t = It(t.nextSibling);
    }
    if (ps(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(f(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                tt = It(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        tt = null;
      }
    } else tt = et ? It(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ms() {
    for (var e = tt; e; ) e = It(e.nextSibling);
  }
  function Nn() {
    tt = et = null, he = !1;
  }
  function Fo(e) {
    ft === null ? ft = [e] : ft.push(e);
  }
  var vf = J.ReactCurrentBatchConfig;
  function sr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(f(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(f(147, e));
        var l = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
          var u = l.refs;
          i === null ? delete u[o] : u[o] = i;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(f(284));
      if (!n._owner) throw Error(f(290, e));
    }
    return e;
  }
  function ol(e, t) {
    throw e = Object.prototype.toString.call(t), Error(f(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function hs(e) {
    var t = e._init;
    return t(e._payload);
  }
  function vs(e) {
    function t(d, a) {
      if (e) {
        var p = d.deletions;
        p === null ? (d.deletions = [a], d.flags |= 16) : p.push(a);
      }
    }
    function n(d, a) {
      if (!e) return null;
      for (; a !== null; ) t(d, a), a = a.sibling;
      return null;
    }
    function r(d, a) {
      for (d = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? d.set(a.key, a) : d.set(a.index, a), a = a.sibling;
      return d;
    }
    function l(d, a) {
      return d = Yt(d, a), d.index = 0, d.sibling = null, d;
    }
    function o(d, a, p) {
      return d.index = p, e ? (p = d.alternate, p !== null ? (p = p.index, p < a ? (d.flags |= 2, a) : p) : (d.flags |= 2, a)) : (d.flags |= 1048576, a);
    }
    function i(d) {
      return e && d.alternate === null && (d.flags |= 2), d;
    }
    function u(d, a, p, S) {
      return a === null || a.tag !== 6 ? (a = Ni(p, d.mode, S), a.return = d, a) : (a = l(a, p), a.return = d, a);
    }
    function s(d, a, p, S) {
      var O = p.type;
      return O === ue ? k(d, a, p.props.children, S, p.key) : a !== null && (a.elementType === O || typeof O == "object" && O !== null && O.$$typeof === Oe && hs(O) === a.type) ? (S = l(a, p.props), S.ref = sr(d, a, p), S.return = d, S) : (S = jl(p.type, p.key, p.props, null, d.mode, S), S.ref = sr(d, a, p), S.return = d, S);
    }
    function m(d, a, p, S) {
      return a === null || a.tag !== 4 || a.stateNode.containerInfo !== p.containerInfo || a.stateNode.implementation !== p.implementation ? (a = zi(p, d.mode, S), a.return = d, a) : (a = l(a, p.children || []), a.return = d, a);
    }
    function k(d, a, p, S, O) {
      return a === null || a.tag !== 7 ? (a = an(p, d.mode, S, O), a.return = d, a) : (a = l(a, p), a.return = d, a);
    }
    function x(d, a, p) {
      if (typeof a == "string" && a !== "" || typeof a == "number") return a = Ni("" + a, d.mode, p), a.return = d, a;
      if (typeof a == "object" && a !== null) {
        switch (a.$$typeof) {
          case ie:
            return p = jl(a.type, a.key, a.props, null, d.mode, p), p.ref = sr(d, null, a), p.return = d, p;
          case se:
            return a = zi(a, d.mode, p), a.return = d, a;
          case Oe:
            var S = a._init;
            return x(d, S(a._payload), p);
        }
        if (In(a) || F(a)) return a = an(a, d.mode, p, null), a.return = d, a;
        ol(d, a);
      }
      return null;
    }
    function y(d, a, p, S) {
      var O = a !== null ? a.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number") return O !== null ? null : u(d, a, "" + p, S);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ie:
            return p.key === O ? s(d, a, p, S) : null;
          case se:
            return p.key === O ? m(d, a, p, S) : null;
          case Oe:
            return O = p._init, y(
              d,
              a,
              O(p._payload),
              S
            );
        }
        if (In(p) || F(p)) return O !== null ? null : k(d, a, p, S, null);
        ol(d, p);
      }
      return null;
    }
    function z(d, a, p, S, O) {
      if (typeof S == "string" && S !== "" || typeof S == "number") return d = d.get(p) || null, u(a, d, "" + S, O);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ie:
            return d = d.get(S.key === null ? p : S.key) || null, s(a, d, S, O);
          case se:
            return d = d.get(S.key === null ? p : S.key) || null, m(a, d, S, O);
          case Oe:
            var D = S._init;
            return z(d, a, p, D(S._payload), O);
        }
        if (In(S) || F(S)) return d = d.get(p) || null, k(a, d, S, O, null);
        ol(a, S);
      }
      return null;
    }
    function T(d, a, p, S) {
      for (var O = null, D = null, I = a, $ = a = 0, je = null; I !== null && $ < p.length; $++) {
        I.index > $ ? (je = I, I = null) : je = I.sibling;
        var te = y(d, I, p[$], S);
        if (te === null) {
          I === null && (I = je);
          break;
        }
        e && I && te.alternate === null && t(d, I), a = o(te, a, $), D === null ? O = te : D.sibling = te, D = te, I = je;
      }
      if ($ === p.length) return n(d, I), he && en(d, $), O;
      if (I === null) {
        for (; $ < p.length; $++) I = x(d, p[$], S), I !== null && (a = o(I, a, $), D === null ? O = I : D.sibling = I, D = I);
        return he && en(d, $), O;
      }
      for (I = r(d, I); $ < p.length; $++) je = z(I, d, $, p[$], S), je !== null && (e && je.alternate !== null && I.delete(je.key === null ? $ : je.key), a = o(je, a, $), D === null ? O = je : D.sibling = je, D = je);
      return e && I.forEach(function(Xt) {
        return t(d, Xt);
      }), he && en(d, $), O;
    }
    function L(d, a, p, S) {
      var O = F(p);
      if (typeof O != "function") throw Error(f(150));
      if (p = O.call(p), p == null) throw Error(f(151));
      for (var D = O = null, I = a, $ = a = 0, je = null, te = p.next(); I !== null && !te.done; $++, te = p.next()) {
        I.index > $ ? (je = I, I = null) : je = I.sibling;
        var Xt = y(d, I, te.value, S);
        if (Xt === null) {
          I === null && (I = je);
          break;
        }
        e && I && Xt.alternate === null && t(d, I), a = o(Xt, a, $), D === null ? O = Xt : D.sibling = Xt, D = Xt, I = je;
      }
      if (te.done) return n(
        d,
        I
      ), he && en(d, $), O;
      if (I === null) {
        for (; !te.done; $++, te = p.next()) te = x(d, te.value, S), te !== null && (a = o(te, a, $), D === null ? O = te : D.sibling = te, D = te);
        return he && en(d, $), O;
      }
      for (I = r(d, I); !te.done; $++, te = p.next()) te = z(I, d, $, te.value, S), te !== null && (e && te.alternate !== null && I.delete(te.key === null ? $ : te.key), a = o(te, a, $), D === null ? O = te : D.sibling = te, D = te);
      return e && I.forEach(function(Xf) {
        return t(d, Xf);
      }), he && en(d, $), O;
    }
    function xe(d, a, p, S) {
      if (typeof p == "object" && p !== null && p.type === ue && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ie:
            e: {
              for (var O = p.key, D = a; D !== null; ) {
                if (D.key === O) {
                  if (O = p.type, O === ue) {
                    if (D.tag === 7) {
                      n(d, D.sibling), a = l(D, p.props.children), a.return = d, d = a;
                      break e;
                    }
                  } else if (D.elementType === O || typeof O == "object" && O !== null && O.$$typeof === Oe && hs(O) === D.type) {
                    n(d, D.sibling), a = l(D, p.props), a.ref = sr(d, D, p), a.return = d, d = a;
                    break e;
                  }
                  n(d, D);
                  break;
                } else t(d, D);
                D = D.sibling;
              }
              p.type === ue ? (a = an(p.props.children, d.mode, S, p.key), a.return = d, d = a) : (S = jl(p.type, p.key, p.props, null, d.mode, S), S.ref = sr(d, a, p), S.return = d, d = S);
            }
            return i(d);
          case se:
            e: {
              for (D = p.key; a !== null; ) {
                if (a.key === D) if (a.tag === 4 && a.stateNode.containerInfo === p.containerInfo && a.stateNode.implementation === p.implementation) {
                  n(d, a.sibling), a = l(a, p.children || []), a.return = d, d = a;
                  break e;
                } else {
                  n(d, a);
                  break;
                }
                else t(d, a);
                a = a.sibling;
              }
              a = zi(p, d.mode, S), a.return = d, d = a;
            }
            return i(d);
          case Oe:
            return D = p._init, xe(d, a, D(p._payload), S);
        }
        if (In(p)) return T(d, a, p, S);
        if (F(p)) return L(d, a, p, S);
        ol(d, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p, a !== null && a.tag === 6 ? (n(d, a.sibling), a = l(a, p), a.return = d, d = a) : (n(d, a), a = Ni(p, d.mode, S), a.return = d, d = a), i(d)) : n(d, a);
    }
    return xe;
  }
  var zn = vs(!0), gs = vs(!1), il = At(null), ul = null, Pn = null, Do = null;
  function Io() {
    Do = Pn = ul = null;
  }
  function Ao(e) {
    var t = il.current;
    pe(il), e._currentValue = t;
  }
  function $o(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function jn(e, t) {
    ul = e, Do = Pn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Qe = !0), e.firstContext = null);
  }
  function ot(e) {
    var t = e._currentValue;
    if (Do !== e) if (e = { context: e, memoizedValue: t, next: null }, Pn === null) {
      if (ul === null) throw Error(f(308));
      Pn = e, ul.dependencies = { lanes: 0, firstContext: e };
    } else Pn = Pn.next = e;
    return t;
  }
  var tn = null;
  function Uo(e) {
    tn === null ? tn = [e] : tn.push(e);
  }
  function ys(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Uo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ct(e, r);
  }
  function Ct(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Ht = !1;
  function Ho(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function ws(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Nt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Bt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (q & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Ct(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Uo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Ct(e, n);
  }
  function sl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, eo(e, n);
    }
  }
  function ks(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? l = o = i : o = o.next = i, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function al(e, t, n, r) {
    var l = e.updateQueue;
    Ht = !1;
    var o = l.firstBaseUpdate, i = l.lastBaseUpdate, u = l.shared.pending;
    if (u !== null) {
      l.shared.pending = null;
      var s = u, m = s.next;
      s.next = null, i === null ? o = m : i.next = m, i = s;
      var k = e.alternate;
      k !== null && (k = k.updateQueue, u = k.lastBaseUpdate, u !== i && (u === null ? k.firstBaseUpdate = m : u.next = m, k.lastBaseUpdate = s));
    }
    if (o !== null) {
      var x = l.baseState;
      i = 0, k = m = s = null, u = o;
      do {
        var y = u.lane, z = u.eventTime;
        if ((r & y) === y) {
          k !== null && (k = k.next = {
            eventTime: z,
            lane: 0,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null
          });
          e: {
            var T = e, L = u;
            switch (y = t, z = n, L.tag) {
              case 1:
                if (T = L.payload, typeof T == "function") {
                  x = T.call(z, x, y);
                  break e;
                }
                x = T;
                break e;
              case 3:
                T.flags = T.flags & -65537 | 128;
              case 0:
                if (T = L.payload, y = typeof T == "function" ? T.call(z, x, y) : T, y == null) break e;
                x = j({}, x, y);
                break e;
              case 2:
                Ht = !0;
            }
          }
          u.callback !== null && u.lane !== 0 && (e.flags |= 64, y = l.effects, y === null ? l.effects = [u] : y.push(u));
        } else z = { eventTime: z, lane: y, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, k === null ? (m = k = z, s = x) : k = k.next = z, i |= y;
        if (u = u.next, u === null) {
          if (u = l.shared.pending, u === null) break;
          y = u, u = y.next, y.next = null, l.lastBaseUpdate = y, l.shared.pending = null;
        }
      } while (!0);
      if (k === null && (s = x), l.baseState = s, l.firstBaseUpdate = m, l.lastBaseUpdate = k, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          i |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      ln |= i, e.lanes = i, e.memoizedState = x;
    }
  }
  function xs(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(f(191, l));
        l.call(r);
      }
    }
  }
  var ar = {}, yt = At(ar), cr = At(ar), fr = At(ar);
  function nn(e) {
    if (e === ar) throw Error(f(174));
    return e;
  }
  function Bo(e, t) {
    switch (ce(fr, t), ce(cr, e), ce(yt, ar), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Bl(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Bl(t, e);
    }
    pe(yt), ce(yt, t);
  }
  function Rn() {
    pe(yt), pe(cr), pe(fr);
  }
  function Ss(e) {
    nn(fr.current);
    var t = nn(yt.current), n = Bl(t, e.type);
    t !== n && (ce(cr, e), ce(yt, n));
  }
  function Wo(e) {
    cr.current === e && (pe(yt), pe(cr));
  }
  var ve = At(0);
  function cl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Vo = [];
  function Qo() {
    for (var e = 0; e < Vo.length; e++) Vo[e]._workInProgressVersionPrimary = null;
    Vo.length = 0;
  }
  var fl = J.ReactCurrentDispatcher, Ko = J.ReactCurrentBatchConfig, rn = 0, ge = null, Ce = null, ze = null, dl = !1, dr = !1, pr = 0, gf = 0;
  function Fe() {
    throw Error(f(321));
  }
  function Go(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!ct(e[n], t[n])) return !1;
    return !0;
  }
  function Yo(e, t, n, r, l, o) {
    if (rn = o, ge = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fl.current = e === null || e.memoizedState === null ? xf : Sf, e = n(r, l), dr) {
      o = 0;
      do {
        if (dr = !1, pr = 0, 25 <= o) throw Error(f(301));
        o += 1, ze = Ce = null, t.updateQueue = null, fl.current = _f, e = n(r, l);
      } while (dr);
    }
    if (fl.current = hl, t = Ce !== null && Ce.next !== null, rn = 0, ze = Ce = ge = null, dl = !1, t) throw Error(f(300));
    return e;
  }
  function Xo() {
    var e = pr !== 0;
    return pr = 0, e;
  }
  function wt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return ze === null ? ge.memoizedState = ze = e : ze = ze.next = e, ze;
  }
  function it() {
    if (Ce === null) {
      var e = ge.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ce.next;
    var t = ze === null ? ge.memoizedState : ze.next;
    if (t !== null) ze = t, Ce = e;
    else {
      if (e === null) throw Error(f(310));
      Ce = e, e = { memoizedState: Ce.memoizedState, baseState: Ce.baseState, baseQueue: Ce.baseQueue, queue: Ce.queue, next: null }, ze === null ? ge.memoizedState = ze = e : ze = ze.next = e;
    }
    return ze;
  }
  function mr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Zo(e) {
    var t = it(), n = t.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = e;
    var r = Ce, l = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var i = l.next;
        l.next = o.next, o.next = i;
      }
      r.baseQueue = l = o, n.pending = null;
    }
    if (l !== null) {
      o = l.next, r = r.baseState;
      var u = i = null, s = null, m = o;
      do {
        var k = m.lane;
        if ((rn & k) === k) s !== null && (s = s.next = { lane: 0, action: m.action, hasEagerState: m.hasEagerState, eagerState: m.eagerState, next: null }), r = m.hasEagerState ? m.eagerState : e(r, m.action);
        else {
          var x = {
            lane: k,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          };
          s === null ? (u = s = x, i = r) : s = s.next = x, ge.lanes |= k, ln |= k;
        }
        m = m.next;
      } while (m !== null && m !== o);
      s === null ? i = r : s.next = u, ct(r, t.memoizedState) || (Qe = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, ge.lanes |= o, ln |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Jo(e) {
    var t = it(), n = t.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var i = l = l.next;
      do
        o = e(o, i.action), i = i.next;
      while (i !== l);
      ct(o, t.memoizedState) || (Qe = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function _s() {
  }
  function Es(e, t) {
    var n = ge, r = it(), l = t(), o = !ct(r.memoizedState, l);
    if (o && (r.memoizedState = l, Qe = !0), r = r.queue, qo(zs.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || ze !== null && ze.memoizedState.tag & 1) {
      if (n.flags |= 2048, hr(9, Ns.bind(null, n, r, l, t), void 0, null), Pe === null) throw Error(f(349));
      (rn & 30) !== 0 || Cs(n, t, l);
    }
    return l;
  }
  function Cs(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ge.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ge.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Ns(e, t, n, r) {
    t.value = n, t.getSnapshot = r, Ps(t) && js(e);
  }
  function zs(e, t, n) {
    return n(function() {
      Ps(t) && js(e);
    });
  }
  function Ps(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ct(e, n);
    } catch {
      return !0;
    }
  }
  function js(e) {
    var t = Ct(e, 1);
    t !== null && ht(t, e, 1, -1);
  }
  function Rs(e) {
    var t = wt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: mr, lastRenderedState: e }, t.queue = e, e = e.dispatch = kf.bind(null, ge, e), [t.memoizedState, e];
  }
  function hr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ge.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ge.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ts() {
    return it().memoizedState;
  }
  function pl(e, t, n, r) {
    var l = wt();
    ge.flags |= e, l.memoizedState = hr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function ml(e, t, n, r) {
    var l = it();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (Ce !== null) {
      var i = Ce.memoizedState;
      if (o = i.destroy, r !== null && Go(r, i.deps)) {
        l.memoizedState = hr(t, n, o, r);
        return;
      }
    }
    ge.flags |= e, l.memoizedState = hr(1 | t, n, o, r);
  }
  function Ls(e, t) {
    return pl(8390656, 8, e, t);
  }
  function qo(e, t) {
    return ml(2048, 8, e, t);
  }
  function Os(e, t) {
    return ml(4, 2, e, t);
  }
  function Ms(e, t) {
    return ml(4, 4, e, t);
  }
  function Fs(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ds(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ml(4, 4, Fs.bind(null, t, e), n);
  }
  function bo() {
  }
  function Is(e, t) {
    var n = it();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Go(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function As(e, t) {
    var n = it();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Go(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function $s(e, t, n) {
    return (rn & 21) === 0 ? (e.baseState && (e.baseState = !1, Qe = !0), e.memoizedState = n) : (ct(n, t) || (n = hu(), ge.lanes |= n, ln |= n, e.baseState = !0), t);
  }
  function yf(e, t) {
    var n = le;
    le = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Ko.transition;
    Ko.transition = {};
    try {
      e(!1), t();
    } finally {
      le = n, Ko.transition = r;
    }
  }
  function Us() {
    return it().memoizedState;
  }
  function wf(e, t, n) {
    var r = Kt(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Hs(e)) Bs(t, n);
    else if (n = ys(e, t, n, r), n !== null) {
      var l = Ue();
      ht(n, e, r, l), Ws(n, t, r);
    }
  }
  function kf(e, t, n) {
    var r = Kt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Hs(e)) Bs(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var i = t.lastRenderedState, u = o(i, n);
        if (l.hasEagerState = !0, l.eagerState = u, ct(u, i)) {
          var s = t.interleaved;
          s === null ? (l.next = l, Uo(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = ys(e, t, l, r), n !== null && (l = Ue(), ht(n, e, r, l), Ws(n, t, r));
    }
  }
  function Hs(e) {
    var t = e.alternate;
    return e === ge || t !== null && t === ge;
  }
  function Bs(e, t) {
    dr = dl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ws(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, eo(e, n);
    }
  }
  var hl = { readContext: ot, useCallback: Fe, useContext: Fe, useEffect: Fe, useImperativeHandle: Fe, useInsertionEffect: Fe, useLayoutEffect: Fe, useMemo: Fe, useReducer: Fe, useRef: Fe, useState: Fe, useDebugValue: Fe, useDeferredValue: Fe, useTransition: Fe, useMutableSource: Fe, useSyncExternalStore: Fe, useId: Fe, unstable_isNewReconciler: !1 }, xf = { readContext: ot, useCallback: function(e, t) {
    return wt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: ot, useEffect: Ls, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, pl(
      4194308,
      4,
      Fs.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return pl(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return pl(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = wt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = wf.bind(null, ge, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = wt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Rs, useDebugValue: bo, useDeferredValue: function(e) {
    return wt().memoizedState = e;
  }, useTransition: function() {
    var e = Rs(!1), t = e[0];
    return e = yf.bind(null, e[1]), wt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = ge, l = wt();
    if (he) {
      if (n === void 0) throw Error(f(407));
      n = n();
    } else {
      if (n = t(), Pe === null) throw Error(f(349));
      (rn & 30) !== 0 || Cs(r, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, Ls(zs.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, hr(9, Ns.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = wt(), t = Pe.identifierPrefix;
    if (he) {
      var n = Et, r = _t;
      n = (r & ~(1 << 32 - at(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = pr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = gf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Sf = {
    readContext: ot,
    useCallback: Is,
    useContext: ot,
    useEffect: qo,
    useImperativeHandle: Ds,
    useInsertionEffect: Os,
    useLayoutEffect: Ms,
    useMemo: As,
    useReducer: Zo,
    useRef: Ts,
    useState: function() {
      return Zo(mr);
    },
    useDebugValue: bo,
    useDeferredValue: function(e) {
      var t = it();
      return $s(t, Ce.memoizedState, e);
    },
    useTransition: function() {
      var e = Zo(mr)[0], t = it().memoizedState;
      return [e, t];
    },
    useMutableSource: _s,
    useSyncExternalStore: Es,
    useId: Us,
    unstable_isNewReconciler: !1
  }, _f = { readContext: ot, useCallback: Is, useContext: ot, useEffect: qo, useImperativeHandle: Ds, useInsertionEffect: Os, useLayoutEffect: Ms, useMemo: As, useReducer: Jo, useRef: Ts, useState: function() {
    return Jo(mr);
  }, useDebugValue: bo, useDeferredValue: function(e) {
    var t = it();
    return Ce === null ? t.memoizedState = e : $s(t, Ce.memoizedState, e);
  }, useTransition: function() {
    var e = Jo(mr)[0], t = it().memoizedState;
    return [e, t];
  }, useMutableSource: _s, useSyncExternalStore: Es, useId: Us, unstable_isNewReconciler: !1 };
  function dt(e, t) {
    if (e && e.defaultProps) {
      t = j({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ei(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : j({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var vl = { isMounted: function(e) {
    return (e = e._reactInternals) ? Zt(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ue(), l = Kt(e), o = Nt(r, l);
    o.payload = t, n != null && (o.callback = n), t = Bt(e, o, l), t !== null && (ht(t, e, l, r), sl(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ue(), l = Kt(e), o = Nt(r, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Bt(e, o, l), t !== null && (ht(t, e, l, r), sl(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ue(), r = Kt(e), l = Nt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Bt(e, l, r), t !== null && (ht(t, e, r, n), sl(t, e, r));
  } };
  function Vs(e, t, n, r, l, o, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !tr(n, r) || !tr(l, o) : !0;
  }
  function Qs(e, t, n) {
    var r = !1, l = $t, o = t.contextType;
    return typeof o == "object" && o !== null ? o = ot(o) : (l = Ve(t) ? qt : Me.current, r = t.contextTypes, o = (r = r != null) ? _n(e, l) : $t), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = vl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function Ks(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && vl.enqueueReplaceState(t, t.state, null);
  }
  function ti(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Ho(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = ot(o) : (o = Ve(t) ? qt : Me.current, l.context = _n(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (ei(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && vl.enqueueReplaceState(l, l.state, null), al(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Tn(e, t) {
    try {
      var n = "", r = t;
      do
        n += b(r), r = r.return;
      while (r);
      var l = n;
    } catch (o) {
      l = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function ni(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function ri(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Ef = typeof WeakMap == "function" ? WeakMap : Map;
  function Gs(e, t, n) {
    n = Nt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      _l || (_l = !0, yi = r), ri(e, t);
    }, n;
  }
  function Ys(e, t, n) {
    n = Nt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        ri(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      ri(e, t), typeof r != "function" && (Vt === null ? Vt = /* @__PURE__ */ new Set([this]) : Vt.add(this));
      var i = t.stack;
      this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
    }), n;
  }
  function Xs(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Ef();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Af.bind(null, e, t, n), t.then(e, e));
  }
  function Zs(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Js(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Nt(-1, 1), t.tag = 2, Bt(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Cf = J.ReactCurrentOwner, Qe = !1;
  function $e(e, t, n, r) {
    t.child = e === null ? gs(t, null, n, r) : zn(t, e.child, n, r);
  }
  function qs(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return jn(t, l), r = Yo(e, t, n, r, o, l), n = Xo(), e !== null && !Qe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, zt(e, t, l)) : (he && n && To(t), t.flags |= 1, $e(e, t, r, l), t.child);
  }
  function bs(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !Ci(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, ea(e, t, o, r, l)) : (e = jl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var i = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : tr, n(i, r) && e.ref === t.ref) return zt(e, t, l);
    }
    return t.flags |= 1, e = Yt(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ea(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (tr(o, r) && e.ref === t.ref) if (Qe = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Qe = !0);
      else return t.lanes = e.lanes, zt(e, t, l);
    }
    return li(e, t, n, r, l);
  }
  function ta(e, t, n) {
    var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ce(On, nt), nt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ce(On, nt), nt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, ce(On, nt), nt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, ce(On, nt), nt |= r;
    return $e(e, t, l, n), t.child;
  }
  function na(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function li(e, t, n, r, l) {
    var o = Ve(n) ? qt : Me.current;
    return o = _n(t, o), jn(t, l), n = Yo(e, t, n, r, o, l), r = Xo(), e !== null && !Qe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, zt(e, t, l)) : (he && r && To(t), t.flags |= 1, $e(e, t, n, l), t.child);
  }
  function ra(e, t, n, r, l) {
    if (Ve(n)) {
      var o = !0;
      el(t);
    } else o = !1;
    if (jn(t, l), t.stateNode === null) yl(e, t), Qs(t, n, r), ti(t, n, r, l), r = !0;
    else if (e === null) {
      var i = t.stateNode, u = t.memoizedProps;
      i.props = u;
      var s = i.context, m = n.contextType;
      typeof m == "object" && m !== null ? m = ot(m) : (m = Ve(n) ? qt : Me.current, m = _n(t, m));
      var k = n.getDerivedStateFromProps, x = typeof k == "function" || typeof i.getSnapshotBeforeUpdate == "function";
      x || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== r || s !== m) && Ks(t, i, r, m), Ht = !1;
      var y = t.memoizedState;
      i.state = y, al(t, r, i, l), s = t.memoizedState, u !== r || y !== s || We.current || Ht ? (typeof k == "function" && (ei(t, n, k, r), s = t.memoizedState), (u = Ht || Vs(t, n, u, r, y, s, m)) ? (x || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = m, r = u) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      i = t.stateNode, ws(e, t), u = t.memoizedProps, m = t.type === t.elementType ? u : dt(t.type, u), i.props = m, x = t.pendingProps, y = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = ot(s) : (s = Ve(n) ? qt : Me.current, s = _n(t, s));
      var z = n.getDerivedStateFromProps;
      (k = typeof z == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== x || y !== s) && Ks(t, i, r, s), Ht = !1, y = t.memoizedState, i.state = y, al(t, r, i, l);
      var T = t.memoizedState;
      u !== x || y !== T || We.current || Ht ? (typeof z == "function" && (ei(t, n, z, r), T = t.memoizedState), (m = Ht || Vs(t, n, m, r, y, T, s) || !1) ? (k || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, T, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, T, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && y === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && y === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = T), i.props = r, i.state = T, i.context = s, r = m) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && y === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && y === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return oi(e, t, n, r, o, l);
  }
  function oi(e, t, n, r, l, o) {
    na(e, t);
    var i = (t.flags & 128) !== 0;
    if (!r && !i) return l && ss(t, n, !1), zt(e, t, o);
    r = t.stateNode, Cf.current = t;
    var u = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && i ? (t.child = zn(t, e.child, null, o), t.child = zn(t, null, u, o)) : $e(e, t, u, o), t.memoizedState = r.state, l && ss(t, n, !0), t.child;
  }
  function la(e) {
    var t = e.stateNode;
    t.pendingContext ? is(e, t.pendingContext, t.pendingContext !== t.context) : t.context && is(e, t.context, !1), Bo(e, t.containerInfo);
  }
  function oa(e, t, n, r, l) {
    return Nn(), Fo(l), t.flags |= 256, $e(e, t, n, r), t.child;
  }
  var ii = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ui(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ia(e, t, n) {
    var r = t.pendingProps, l = ve.current, o = !1, i = (t.flags & 128) !== 0, u;
    if ((u = i) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ce(ve, l & 1), e === null)
      return Mo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Rl(i, r, 0, null), e = an(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ui(n), t.memoizedState = ii, e) : si(t, i));
    if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return Nf(e, t, i, r, u, l, n);
    if (o) {
      o = r.fallback, i = t.mode, l = e.child, u = l.sibling;
      var s = { mode: "hidden", children: r.children };
      return (i & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Yt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? o = Yt(u, o) : (o = an(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? ui(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = ii, r;
    }
    return o = e.child, e = o.sibling, r = Yt(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function si(e, t) {
    return t = Rl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function gl(e, t, n, r) {
    return r !== null && Fo(r), zn(t, e.child, null, n), e = si(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Nf(e, t, n, r, l, o, i) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = ni(Error(f(422))), gl(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Rl({ mode: "visible", children: r.children }, l, 0, null), o = an(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && zn(t, e.child, null, i), t.child.memoizedState = ui(i), t.memoizedState = ii, o);
    if ((t.mode & 1) === 0) return gl(e, t, i, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
      return r = u, o = Error(f(419)), r = ni(o, r, void 0), gl(e, t, i, r);
    }
    if (u = (i & e.childLanes) !== 0, Qe || u) {
      if (r = Pe, r !== null) {
        switch (i & -i) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | i)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Ct(e, l), ht(r, e, l, -1));
      }
      return Ei(), r = ni(Error(f(421))), gl(e, t, i, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = $f.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, tt = It(l.nextSibling), et = t, he = !0, ft = null, e !== null && (rt[lt++] = _t, rt[lt++] = Et, rt[lt++] = bt, _t = e.id, Et = e.overflow, bt = t), t = si(t, r.children), t.flags |= 4096, t);
  }
  function ua(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), $o(e.return, t, n);
  }
  function ai(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
  }
  function sa(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, o = r.tail;
    if ($e(e, t, r.children, n), r = ve.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ua(e, n, t);
        else if (e.tag === 19) ua(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (ce(ve, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && cl(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), ai(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && cl(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        ai(t, !0, n, null, o);
        break;
      case "together":
        ai(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function yl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function zt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), ln |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(f(153));
    if (t.child !== null) {
      for (e = t.child, n = Yt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Yt(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function zf(e, t, n) {
    switch (t.tag) {
      case 3:
        la(t), Nn();
        break;
      case 5:
        Ss(t);
        break;
      case 1:
        Ve(t.type) && el(t);
        break;
      case 4:
        Bo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        ce(il, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (ce(ve, ve.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? ia(e, t, n) : (ce(ve, ve.current & 1), e = zt(e, t, n), e !== null ? e.sibling : null);
        ce(ve, ve.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return sa(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ce(ve, ve.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, ta(e, t, n);
    }
    return zt(e, t, n);
  }
  var aa, ci, ca, fa;
  aa = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, ci = function() {
  }, ca = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, nn(yt.current);
      var o = null;
      switch (n) {
        case "input":
          l = Al(e, l), r = Al(e, r), o = [];
          break;
        case "select":
          l = j({}, l, { value: void 0 }), r = j({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = Hl(e, l), r = Hl(e, r), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Jr);
      }
      Wl(n, r);
      var i;
      n = null;
      for (m in l) if (!r.hasOwnProperty(m) && l.hasOwnProperty(m) && l[m] != null) if (m === "style") {
        var u = l[m];
        for (i in u) u.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
      } else m !== "dangerouslySetInnerHTML" && m !== "children" && m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && m !== "autoFocus" && (_.hasOwnProperty(m) ? o || (o = []) : (o = o || []).push(m, null));
      for (m in r) {
        var s = r[m];
        if (u = l?.[m], r.hasOwnProperty(m) && s !== u && (s != null || u != null)) if (m === "style") if (u) {
          for (i in u) !u.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
          for (i in s) s.hasOwnProperty(i) && u[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
        } else n || (o || (o = []), o.push(
          m,
          n
        )), n = s;
        else m === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (o = o || []).push(m, s)) : m === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(m, "" + s) : m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && (_.hasOwnProperty(m) ? (s != null && m === "onScroll" && de("scroll", e), o || u === s || (o = [])) : (o = o || []).push(m, s));
      }
      n && (o = o || []).push("style", n);
      var m = o;
      (t.updateQueue = m) && (t.flags |= 4);
    }
  }, fa = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function vr(e, t) {
    if (!he) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function De(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Pf(e, t, n) {
    var r = t.pendingProps;
    switch (Lo(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return De(t), null;
      case 1:
        return Ve(t.type) && br(), De(t), null;
      case 3:
        return r = t.stateNode, Rn(), pe(We), pe(Me), Qo(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (ll(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ft !== null && (xi(ft), ft = null))), ci(e, t), De(t), null;
      case 5:
        Wo(t);
        var l = nn(fr.current);
        if (n = t.type, e !== null && t.stateNode != null) ca(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(f(166));
            return De(t), null;
          }
          if (e = nn(yt.current), ll(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[gt] = t, r[ir] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                de("cancel", r), de("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                de("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < rr.length; l++) de(rr[l], r);
                break;
              case "source":
                de("error", r);
                break;
              case "img":
              case "image":
              case "link":
                de(
                  "error",
                  r
                ), de("load", r);
                break;
              case "details":
                de("toggle", r);
                break;
              case "input":
                Qi(r, o), de("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, de("invalid", r);
                break;
              case "textarea":
                Yi(r, o), de("invalid", r);
            }
            Wl(n, o), l = null;
            for (var i in o) if (o.hasOwnProperty(i)) {
              var u = o[i];
              i === "children" ? typeof u == "string" ? r.textContent !== u && (o.suppressHydrationWarning !== !0 && Zr(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (o.suppressHydrationWarning !== !0 && Zr(
                r.textContent,
                u,
                e
              ), l = ["children", "" + u]) : _.hasOwnProperty(i) && u != null && i === "onScroll" && de("scroll", r);
            }
            switch (n) {
              case "input":
                zr(r), Gi(r, o, !0);
                break;
              case "textarea":
                zr(r), Zi(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = Jr);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ji(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[gt] = t, e[ir] = r, aa(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (i = Vl(n, r), n) {
                case "dialog":
                  de("cancel", e), de("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  de("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < rr.length; l++) de(rr[l], e);
                  l = r;
                  break;
                case "source":
                  de("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  de(
                    "error",
                    e
                  ), de("load", e), l = r;
                  break;
                case "details":
                  de("toggle", e), l = r;
                  break;
                case "input":
                  Qi(e, r), l = Al(e, r), de("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = j({}, r, { value: void 0 }), de("invalid", e);
                  break;
                case "textarea":
                  Yi(e, r), l = Hl(e, r), de("invalid", e);
                  break;
                default:
                  l = r;
              }
              Wl(n, l), u = l;
              for (o in u) if (u.hasOwnProperty(o)) {
                var s = u[o];
                o === "style" ? eu(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && qi(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && An(e, s) : typeof s == "number" && An(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (_.hasOwnProperty(o) ? s != null && o === "onScroll" && de("scroll", e) : s != null && oe(e, o, s, i));
              }
              switch (n) {
                case "input":
                  zr(e), Gi(e, r, !1);
                  break;
                case "textarea":
                  zr(e), Zi(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + re(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? fn(e, !!r.multiple, o, !1) : r.defaultValue != null && fn(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Jr);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return De(t), null;
      case 6:
        if (e && t.stateNode != null) fa(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(f(166));
          if (n = nn(fr.current), nn(yt.current), ll(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[gt] = t, (o = r.nodeValue !== n) && (e = et, e !== null)) switch (e.tag) {
              case 3:
                Zr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Zr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[gt] = t, t.stateNode = r;
        }
        return De(t), null;
      case 13:
        if (pe(ve), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (he && tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ms(), Nn(), t.flags |= 98560, o = !1;
          else if (o = ll(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(f(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(f(317));
              o[gt] = t;
            } else Nn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            De(t), o = !1;
          } else ft !== null && (xi(ft), ft = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ve.current & 1) !== 0 ? Ne === 0 && (Ne = 3) : Ei())), t.updateQueue !== null && (t.flags |= 4), De(t), null);
      case 4:
        return Rn(), ci(e, t), e === null && lr(t.stateNode.containerInfo), De(t), null;
      case 10:
        return Ao(t.type._context), De(t), null;
      case 17:
        return Ve(t.type) && br(), De(t), null;
      case 19:
        if (pe(ve), o = t.memoizedState, o === null) return De(t), null;
        if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) vr(o, !1);
        else {
          if (Ne !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (i = cl(e), i !== null) {
              for (t.flags |= 128, vr(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ce(ve, ve.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && ke() > Mn && (t.flags |= 128, r = !0, vr(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = cl(i), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), vr(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !he) return De(t), null;
          } else 2 * ke() - o.renderingStartTime > Mn && n !== 1073741824 && (t.flags |= 128, r = !0, vr(o, !1), t.lanes = 4194304);
          o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = ke(), t.sibling = null, n = ve.current, ce(ve, r ? n & 1 | 2 : n & 1), t) : (De(t), null);
      case 22:
      case 23:
        return _i(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (nt & 1073741824) !== 0 && (De(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : De(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(f(156, t.tag));
  }
  function jf(e, t) {
    switch (Lo(t), t.tag) {
      case 1:
        return Ve(t.type) && br(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Rn(), pe(We), pe(Me), Qo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Wo(t), null;
      case 13:
        if (pe(ve), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(f(340));
          Nn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return pe(ve), null;
      case 4:
        return Rn(), null;
      case 10:
        return Ao(t.type._context), null;
      case 22:
      case 23:
        return _i(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var wl = !1, Ie = !1, Rf = typeof WeakSet == "function" ? WeakSet : Set, P = null;
  function Ln(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      we(e, t, r);
    }
    else n.current = null;
  }
  function fi(e, t, n) {
    try {
      n();
    } catch (r) {
      we(e, t, r);
    }
  }
  var da = !1;
  function Tf(e, t) {
    if (_o = $r, e = Vu(), ho(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var i = 0, u = -1, s = -1, m = 0, k = 0, x = e, y = null;
          t: for (; ; ) {
            for (var z; x !== n || l !== 0 && x.nodeType !== 3 || (u = i + l), x !== o || r !== 0 && x.nodeType !== 3 || (s = i + r), x.nodeType === 3 && (i += x.nodeValue.length), (z = x.firstChild) !== null; )
              y = x, x = z;
            for (; ; ) {
              if (x === e) break t;
              if (y === n && ++m === l && (u = i), y === o && ++k === r && (s = i), (z = x.nextSibling) !== null) break;
              x = y, y = x.parentNode;
            }
            x = z;
          }
          n = u === -1 || s === -1 ? null : { start: u, end: s };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Eo = { focusedElem: e, selectionRange: n }, $r = !1, P = t; P !== null; ) if (t = P, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, P = e;
    else for (; P !== null; ) {
      t = P;
      try {
        var T = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (T !== null) {
              var L = T.memoizedProps, xe = T.memoizedState, d = t.stateNode, a = d.getSnapshotBeforeUpdate(t.elementType === t.type ? L : dt(t.type, L), xe);
              d.__reactInternalSnapshotBeforeUpdate = a;
            }
            break;
          case 3:
            var p = t.stateNode.containerInfo;
            p.nodeType === 1 ? p.textContent = "" : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(f(163));
        }
      } catch (S) {
        we(t, t.return, S);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, P = e;
        break;
      }
      P = t.return;
    }
    return T = da, da = !1, T;
  }
  function gr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && fi(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function kl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function di(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function pa(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, pa(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[gt], delete t[ir], delete t[Po], delete t[pf], delete t[mf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ma(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ha(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ma(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function pi(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Jr));
    else if (r !== 4 && (e = e.child, e !== null)) for (pi(e, t, n), e = e.sibling; e !== null; ) pi(e, t, n), e = e.sibling;
  }
  function mi(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (mi(e, t, n), e = e.sibling; e !== null; ) mi(e, t, n), e = e.sibling;
  }
  var Re = null, pt = !1;
  function Wt(e, t, n) {
    for (n = n.child; n !== null; ) va(e, t, n), n = n.sibling;
  }
  function va(e, t, n) {
    if (vt && typeof vt.onCommitFiberUnmount == "function") try {
      vt.onCommitFiberUnmount(Or, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ie || Ln(n, t);
      case 6:
        var r = Re, l = pt;
        Re = null, Wt(e, t, n), Re = r, pt = l, Re !== null && (pt ? (e = Re, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Re.removeChild(n.stateNode));
        break;
      case 18:
        Re !== null && (pt ? (e = Re, n = n.stateNode, e.nodeType === 8 ? zo(e.parentNode, n) : e.nodeType === 1 && zo(e, n), Xn(e)) : zo(Re, n.stateNode));
        break;
      case 4:
        r = Re, l = pt, Re = n.stateNode.containerInfo, pt = !0, Wt(e, t, n), Re = r, pt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ie && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var o = l, i = o.destroy;
            o = o.tag, i !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && fi(n, t, i), l = l.next;
          } while (l !== r);
        }
        Wt(e, t, n);
        break;
      case 1:
        if (!Ie && (Ln(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (u) {
          we(n, t, u);
        }
        Wt(e, t, n);
        break;
      case 21:
        Wt(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Ie = (r = Ie) || n.memoizedState !== null, Wt(e, t, n), Ie = r) : Wt(e, t, n);
        break;
      default:
        Wt(e, t, n);
    }
  }
  function ga(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Rf()), t.forEach(function(r) {
        var l = Uf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function mt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, i = t, u = i;
        e: for (; u !== null; ) {
          switch (u.tag) {
            case 5:
              Re = u.stateNode, pt = !1;
              break e;
            case 3:
              Re = u.stateNode.containerInfo, pt = !0;
              break e;
            case 4:
              Re = u.stateNode.containerInfo, pt = !0;
              break e;
          }
          u = u.return;
        }
        if (Re === null) throw Error(f(160));
        va(o, i, l), Re = null, pt = !1;
        var s = l.alternate;
        s !== null && (s.return = null), l.return = null;
      } catch (m) {
        we(l, t, m);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) ya(t, e), t = t.sibling;
  }
  function ya(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (mt(t, e), kt(e), r & 4) {
          try {
            gr(3, e, e.return), kl(3, e);
          } catch (L) {
            we(e, e.return, L);
          }
          try {
            gr(5, e, e.return);
          } catch (L) {
            we(e, e.return, L);
          }
        }
        break;
      case 1:
        mt(t, e), kt(e), r & 512 && n !== null && Ln(n, n.return);
        break;
      case 5:
        if (mt(t, e), kt(e), r & 512 && n !== null && Ln(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            An(l, "");
          } catch (L) {
            we(e, e.return, L);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, u = e.type, s = e.updateQueue;
          if (e.updateQueue = null, s !== null) try {
            u === "input" && o.type === "radio" && o.name != null && Ki(l, o), Vl(u, i);
            var m = Vl(u, o);
            for (i = 0; i < s.length; i += 2) {
              var k = s[i], x = s[i + 1];
              k === "style" ? eu(l, x) : k === "dangerouslySetInnerHTML" ? qi(l, x) : k === "children" ? An(l, x) : oe(l, k, x, m);
            }
            switch (u) {
              case "input":
                $l(l, o);
                break;
              case "textarea":
                Xi(l, o);
                break;
              case "select":
                var y = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var z = o.value;
                z != null ? fn(l, !!o.multiple, z, !1) : y !== !!o.multiple && (o.defaultValue != null ? fn(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : fn(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[ir] = o;
          } catch (L) {
            we(e, e.return, L);
          }
        }
        break;
      case 6:
        if (mt(t, e), kt(e), r & 4) {
          if (e.stateNode === null) throw Error(f(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (L) {
            we(e, e.return, L);
          }
        }
        break;
      case 3:
        if (mt(t, e), kt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Xn(t.containerInfo);
        } catch (L) {
          we(e, e.return, L);
        }
        break;
      case 4:
        mt(t, e), kt(e);
        break;
      case 13:
        mt(t, e), kt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (gi = ke())), r & 4 && ga(e);
        break;
      case 22:
        if (k = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ie = (m = Ie) || k, mt(t, e), Ie = m) : mt(t, e), kt(e), r & 8192) {
          if (m = e.memoizedState !== null, (e.stateNode.isHidden = m) && !k && (e.mode & 1) !== 0) for (P = e, k = e.child; k !== null; ) {
            for (x = P = k; P !== null; ) {
              switch (y = P, z = y.child, y.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  gr(4, y, y.return);
                  break;
                case 1:
                  Ln(y, y.return);
                  var T = y.stateNode;
                  if (typeof T.componentWillUnmount == "function") {
                    r = y, n = y.return;
                    try {
                      t = r, T.props = t.memoizedProps, T.state = t.memoizedState, T.componentWillUnmount();
                    } catch (L) {
                      we(r, n, L);
                    }
                  }
                  break;
                case 5:
                  Ln(y, y.return);
                  break;
                case 22:
                  if (y.memoizedState !== null) {
                    xa(x);
                    continue;
                  }
              }
              z !== null ? (z.return = y, P = z) : xa(x);
            }
            k = k.sibling;
          }
          e: for (k = null, x = e; ; ) {
            if (x.tag === 5) {
              if (k === null) {
                k = x;
                try {
                  l = x.stateNode, m ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (u = x.stateNode, s = x.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = bi("display", i));
                } catch (L) {
                  we(e, e.return, L);
                }
              }
            } else if (x.tag === 6) {
              if (k === null) try {
                x.stateNode.nodeValue = m ? "" : x.memoizedProps;
              } catch (L) {
                we(e, e.return, L);
              }
            } else if ((x.tag !== 22 && x.tag !== 23 || x.memoizedState === null || x === e) && x.child !== null) {
              x.child.return = x, x = x.child;
              continue;
            }
            if (x === e) break e;
            for (; x.sibling === null; ) {
              if (x.return === null || x.return === e) break e;
              k === x && (k = null), x = x.return;
            }
            k === x && (k = null), x.sibling.return = x.return, x = x.sibling;
          }
        }
        break;
      case 19:
        mt(t, e), kt(e), r & 4 && ga(e);
        break;
      case 21:
        break;
      default:
        mt(
          t,
          e
        ), kt(e);
    }
  }
  function kt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (ma(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(f(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (An(l, ""), r.flags &= -33);
            var o = ha(e);
            mi(e, o, l);
            break;
          case 3:
          case 4:
            var i = r.stateNode.containerInfo, u = ha(e);
            pi(e, u, i);
            break;
          default:
            throw Error(f(161));
        }
      } catch (s) {
        we(e, e.return, s);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Lf(e, t, n) {
    P = e, wa(e);
  }
  function wa(e, t, n) {
    for (var r = (e.mode & 1) !== 0; P !== null; ) {
      var l = P, o = l.child;
      if (l.tag === 22 && r) {
        var i = l.memoizedState !== null || wl;
        if (!i) {
          var u = l.alternate, s = u !== null && u.memoizedState !== null || Ie;
          u = wl;
          var m = Ie;
          if (wl = i, (Ie = s) && !m) for (P = l; P !== null; ) i = P, s = i.child, i.tag === 22 && i.memoizedState !== null ? Sa(l) : s !== null ? (s.return = i, P = s) : Sa(l);
          for (; o !== null; ) P = o, wa(o), o = o.sibling;
          P = l, wl = u, Ie = m;
        }
        ka(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, P = o) : ka(e);
    }
  }
  function ka(e) {
    for (; P !== null; ) {
      var t = P;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ie || kl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ie) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : dt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && xs(t, o, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                xs(t, i, n);
              }
              break;
            case 5:
              var u = t.stateNode;
              if (n === null && t.flags & 4) {
                n = u;
                var s = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && n.focus();
                    break;
                  case "img":
                    s.src && (n.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var m = t.alternate;
                if (m !== null) {
                  var k = m.memoizedState;
                  if (k !== null) {
                    var x = k.dehydrated;
                    x !== null && Xn(x);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(f(163));
          }
          Ie || t.flags & 512 && di(t);
        } catch (y) {
          we(t, t.return, y);
        }
      }
      if (t === e) {
        P = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, P = n;
        break;
      }
      P = t.return;
    }
  }
  function xa(e) {
    for (; P !== null; ) {
      var t = P;
      if (t === e) {
        P = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, P = n;
        break;
      }
      P = t.return;
    }
  }
  function Sa(e) {
    for (; P !== null; ) {
      var t = P;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              kl(4, t);
            } catch (s) {
              we(t, n, s);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (s) {
                we(t, l, s);
              }
            }
            var o = t.return;
            try {
              di(t);
            } catch (s) {
              we(t, o, s);
            }
            break;
          case 5:
            var i = t.return;
            try {
              di(t);
            } catch (s) {
              we(t, i, s);
            }
        }
      } catch (s) {
        we(t, t.return, s);
      }
      if (t === e) {
        P = null;
        break;
      }
      var u = t.sibling;
      if (u !== null) {
        u.return = t.return, P = u;
        break;
      }
      P = t.return;
    }
  }
  var Of = Math.ceil, xl = J.ReactCurrentDispatcher, hi = J.ReactCurrentOwner, ut = J.ReactCurrentBatchConfig, q = 0, Pe = null, _e = null, Te = 0, nt = 0, On = At(0), Ne = 0, yr = null, ln = 0, Sl = 0, vi = 0, wr = null, Ke = null, gi = 0, Mn = 1 / 0, Pt = null, _l = !1, yi = null, Vt = null, El = !1, Qt = null, Cl = 0, kr = 0, wi = null, Nl = -1, zl = 0;
  function Ue() {
    return (q & 6) !== 0 ? ke() : Nl !== -1 ? Nl : Nl = ke();
  }
  function Kt(e) {
    return (e.mode & 1) === 0 ? 1 : (q & 2) !== 0 && Te !== 0 ? Te & -Te : vf.transition !== null ? (zl === 0 && (zl = hu()), zl) : (e = le, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Eu(e.type)), e);
  }
  function ht(e, t, n, r) {
    if (50 < kr) throw kr = 0, wi = null, Error(f(185));
    Vn(e, n, r), ((q & 2) === 0 || e !== Pe) && (e === Pe && ((q & 2) === 0 && (Sl |= n), Ne === 4 && Gt(e, Te)), Ge(e, r), n === 1 && q === 0 && (t.mode & 1) === 0 && (Mn = ke() + 500, tl && Ut()));
  }
  function Ge(e, t) {
    var n = e.callbackNode;
    hc(e, t);
    var r = Dr(e, e === Pe ? Te : 0);
    if (r === 0) n !== null && du(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && du(n), t === 1) e.tag === 0 ? hf(Ea.bind(null, e)) : as(Ea.bind(null, e)), ff(function() {
        (q & 6) === 0 && Ut();
      }), n = null;
      else {
        switch (vu(r)) {
          case 1:
            n = Jl;
            break;
          case 4:
            n = pu;
            break;
          case 16:
            n = Lr;
            break;
          case 536870912:
            n = mu;
            break;
          default:
            n = Lr;
        }
        n = La(n, _a.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function _a(e, t) {
    if (Nl = -1, zl = 0, (q & 6) !== 0) throw Error(f(327));
    var n = e.callbackNode;
    if (Fn() && e.callbackNode !== n) return null;
    var r = Dr(e, e === Pe ? Te : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Pl(e, r);
    else {
      t = r;
      var l = q;
      q |= 2;
      var o = Na();
      (Pe !== e || Te !== t) && (Pt = null, Mn = ke() + 500, un(e, t));
      do
        try {
          Df();
          break;
        } catch (u) {
          Ca(e, u);
        }
      while (!0);
      Io(), xl.current = o, q = l, _e !== null ? t = 0 : (Pe = null, Te = 0, t = Ne);
    }
    if (t !== 0) {
      if (t === 2 && (l = ql(e), l !== 0 && (r = l, t = ki(e, l))), t === 1) throw n = yr, un(e, 0), Gt(e, r), Ge(e, ke()), n;
      if (t === 6) Gt(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Mf(l) && (t = Pl(e, r), t === 2 && (o = ql(e), o !== 0 && (r = o, t = ki(e, o))), t === 1)) throw n = yr, un(e, 0), Gt(e, r), Ge(e, ke()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(f(345));
          case 2:
            sn(e, Ke, Pt);
            break;
          case 3:
            if (Gt(e, r), (r & 130023424) === r && (t = gi + 500 - ke(), 10 < t)) {
              if (Dr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Ue(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = No(sn.bind(null, e, Ke, Pt), t);
              break;
            }
            sn(e, Ke, Pt);
            break;
          case 4:
            if (Gt(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var i = 31 - at(r);
              o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
            }
            if (r = l, r = ke() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Of(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = No(sn.bind(null, e, Ke, Pt), r);
              break;
            }
            sn(e, Ke, Pt);
            break;
          case 5:
            sn(e, Ke, Pt);
            break;
          default:
            throw Error(f(329));
        }
      }
    }
    return Ge(e, ke()), e.callbackNode === n ? _a.bind(null, e) : null;
  }
  function ki(e, t) {
    var n = wr;
    return e.current.memoizedState.isDehydrated && (un(e, t).flags |= 256), e = Pl(e, t), e !== 2 && (t = Ke, Ke = n, t !== null && xi(t)), e;
  }
  function xi(e) {
    Ke === null ? Ke = e : Ke.push.apply(Ke, e);
  }
  function Mf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
          l = l.value;
          try {
            if (!ct(o(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Gt(e, t) {
    for (t &= ~vi, t &= ~Sl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - at(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function Ea(e) {
    if ((q & 6) !== 0) throw Error(f(327));
    Fn();
    var t = Dr(e, 0);
    if ((t & 1) === 0) return Ge(e, ke()), null;
    var n = Pl(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = ql(e);
      r !== 0 && (t = r, n = ki(e, r));
    }
    if (n === 1) throw n = yr, un(e, 0), Gt(e, t), Ge(e, ke()), n;
    if (n === 6) throw Error(f(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, sn(e, Ke, Pt), Ge(e, ke()), null;
  }
  function Si(e, t) {
    var n = q;
    q |= 1;
    try {
      return e(t);
    } finally {
      q = n, q === 0 && (Mn = ke() + 500, tl && Ut());
    }
  }
  function on(e) {
    Qt !== null && Qt.tag === 0 && (q & 6) === 0 && Fn();
    var t = q;
    q |= 1;
    var n = ut.transition, r = le;
    try {
      if (ut.transition = null, le = 1, e) return e();
    } finally {
      le = r, ut.transition = n, q = t, (q & 6) === 0 && Ut();
    }
  }
  function _i() {
    nt = On.current, pe(On);
  }
  function un(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, cf(n)), _e !== null) for (n = _e.return; n !== null; ) {
      var r = n;
      switch (Lo(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && br();
          break;
        case 3:
          Rn(), pe(We), pe(Me), Qo();
          break;
        case 5:
          Wo(r);
          break;
        case 4:
          Rn();
          break;
        case 13:
          pe(ve);
          break;
        case 19:
          pe(ve);
          break;
        case 10:
          Ao(r.type._context);
          break;
        case 22:
        case 23:
          _i();
      }
      n = n.return;
    }
    if (Pe = e, _e = e = Yt(e.current, null), Te = nt = t, Ne = 0, yr = null, vi = Sl = ln = 0, Ke = wr = null, tn !== null) {
      for (t = 0; t < tn.length; t++) if (n = tn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var i = o.next;
          o.next = l, r.next = i;
        }
        n.pending = r;
      }
      tn = null;
    }
    return e;
  }
  function Ca(e, t) {
    do {
      var n = _e;
      try {
        if (Io(), fl.current = hl, dl) {
          for (var r = ge.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          dl = !1;
        }
        if (rn = 0, ze = Ce = ge = null, dr = !1, pr = 0, hi.current = null, n === null || n.return === null) {
          Ne = 1, yr = t, _e = null;
          break;
        }
        e: {
          var o = e, i = n.return, u = n, s = t;
          if (t = Te, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
            var m = s, k = u, x = k.tag;
            if ((k.mode & 1) === 0 && (x === 0 || x === 11 || x === 15)) {
              var y = k.alternate;
              y ? (k.updateQueue = y.updateQueue, k.memoizedState = y.memoizedState, k.lanes = y.lanes) : (k.updateQueue = null, k.memoizedState = null);
            }
            var z = Zs(i);
            if (z !== null) {
              z.flags &= -257, Js(z, i, u, o, t), z.mode & 1 && Xs(o, m, t), t = z, s = m;
              var T = t.updateQueue;
              if (T === null) {
                var L = /* @__PURE__ */ new Set();
                L.add(s), t.updateQueue = L;
              } else T.add(s);
              break e;
            } else {
              if ((t & 1) === 0) {
                Xs(o, m, t), Ei();
                break e;
              }
              s = Error(f(426));
            }
          } else if (he && u.mode & 1) {
            var xe = Zs(i);
            if (xe !== null) {
              (xe.flags & 65536) === 0 && (xe.flags |= 256), Js(xe, i, u, o, t), Fo(Tn(s, u));
              break e;
            }
          }
          o = s = Tn(s, u), Ne !== 4 && (Ne = 2), wr === null ? wr = [o] : wr.push(o), o = i;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var d = Gs(o, s, t);
                ks(o, d);
                break e;
              case 1:
                u = s;
                var a = o.type, p = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (Vt === null || !Vt.has(p)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var S = Ys(o, u, t);
                  ks(o, S);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        Pa(n);
      } catch (O) {
        t = O, _e === n && n !== null && (_e = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Na() {
    var e = xl.current;
    return xl.current = hl, e === null ? hl : e;
  }
  function Ei() {
    (Ne === 0 || Ne === 3 || Ne === 2) && (Ne = 4), Pe === null || (ln & 268435455) === 0 && (Sl & 268435455) === 0 || Gt(Pe, Te);
  }
  function Pl(e, t) {
    var n = q;
    q |= 2;
    var r = Na();
    (Pe !== e || Te !== t) && (Pt = null, un(e, t));
    do
      try {
        Ff();
        break;
      } catch (l) {
        Ca(e, l);
      }
    while (!0);
    if (Io(), q = n, xl.current = r, _e !== null) throw Error(f(261));
    return Pe = null, Te = 0, Ne;
  }
  function Ff() {
    for (; _e !== null; ) za(_e);
  }
  function Df() {
    for (; _e !== null && !ic(); ) za(_e);
  }
  function za(e) {
    var t = Ta(e.alternate, e, nt);
    e.memoizedProps = e.pendingProps, t === null ? Pa(e) : _e = t, hi.current = null;
  }
  function Pa(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Pf(n, t, nt), n !== null) {
          _e = n;
          return;
        }
      } else {
        if (n = jf(n, t), n !== null) {
          n.flags &= 32767, _e = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ne = 6, _e = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        _e = t;
        return;
      }
      _e = t = e;
    } while (t !== null);
    Ne === 0 && (Ne = 5);
  }
  function sn(e, t, n) {
    var r = le, l = ut.transition;
    try {
      ut.transition = null, le = 1, If(e, t, n, r);
    } finally {
      ut.transition = l, le = r;
    }
    return null;
  }
  function If(e, t, n, r) {
    do
      Fn();
    while (Qt !== null);
    if ((q & 6) !== 0) throw Error(f(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(f(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (vc(e, o), e === Pe && (_e = Pe = null, Te = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || El || (El = !0, La(Lr, function() {
      return Fn(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = ut.transition, ut.transition = null;
      var i = le;
      le = 1;
      var u = q;
      q |= 4, hi.current = null, Tf(e, n), ya(n, e), nf(Eo), $r = !!_o, Eo = _o = null, e.current = n, Lf(n), uc(), q = u, le = i, ut.transition = o;
    } else e.current = n;
    if (El && (El = !1, Qt = e, Cl = l), o = e.pendingLanes, o === 0 && (Vt = null), cc(n.stateNode), Ge(e, ke()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (_l) throw _l = !1, e = yi, yi = null, e;
    return (Cl & 1) !== 0 && e.tag !== 0 && Fn(), o = e.pendingLanes, (o & 1) !== 0 ? e === wi ? kr++ : (kr = 0, wi = e) : kr = 0, Ut(), null;
  }
  function Fn() {
    if (Qt !== null) {
      var e = vu(Cl), t = ut.transition, n = le;
      try {
        if (ut.transition = null, le = 16 > e ? 16 : e, Qt === null) var r = !1;
        else {
          if (e = Qt, Qt = null, Cl = 0, (q & 6) !== 0) throw Error(f(331));
          var l = q;
          for (q |= 4, P = e.current; P !== null; ) {
            var o = P, i = o.child;
            if ((P.flags & 16) !== 0) {
              var u = o.deletions;
              if (u !== null) {
                for (var s = 0; s < u.length; s++) {
                  var m = u[s];
                  for (P = m; P !== null; ) {
                    var k = P;
                    switch (k.tag) {
                      case 0:
                      case 11:
                      case 15:
                        gr(8, k, o);
                    }
                    var x = k.child;
                    if (x !== null) x.return = k, P = x;
                    else for (; P !== null; ) {
                      k = P;
                      var y = k.sibling, z = k.return;
                      if (pa(k), k === m) {
                        P = null;
                        break;
                      }
                      if (y !== null) {
                        y.return = z, P = y;
                        break;
                      }
                      P = z;
                    }
                  }
                }
                var T = o.alternate;
                if (T !== null) {
                  var L = T.child;
                  if (L !== null) {
                    T.child = null;
                    do {
                      var xe = L.sibling;
                      L.sibling = null, L = xe;
                    } while (L !== null);
                  }
                }
                P = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && i !== null) i.return = o, P = i;
            else e: for (; P !== null; ) {
              if (o = P, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  gr(9, o, o.return);
              }
              var d = o.sibling;
              if (d !== null) {
                d.return = o.return, P = d;
                break e;
              }
              P = o.return;
            }
          }
          var a = e.current;
          for (P = a; P !== null; ) {
            i = P;
            var p = i.child;
            if ((i.subtreeFlags & 2064) !== 0 && p !== null) p.return = i, P = p;
            else e: for (i = a; P !== null; ) {
              if (u = P, (u.flags & 2048) !== 0) try {
                switch (u.tag) {
                  case 0:
                  case 11:
                  case 15:
                    kl(9, u);
                }
              } catch (O) {
                we(u, u.return, O);
              }
              if (u === i) {
                P = null;
                break e;
              }
              var S = u.sibling;
              if (S !== null) {
                S.return = u.return, P = S;
                break e;
              }
              P = u.return;
            }
          }
          if (q = l, Ut(), vt && typeof vt.onPostCommitFiberRoot == "function") try {
            vt.onPostCommitFiberRoot(Or, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        le = n, ut.transition = t;
      }
    }
    return !1;
  }
  function ja(e, t, n) {
    t = Tn(n, t), t = Gs(e, t, 1), e = Bt(e, t, 1), t = Ue(), e !== null && (Vn(e, 1, t), Ge(e, t));
  }
  function we(e, t, n) {
    if (e.tag === 3) ja(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        ja(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Vt === null || !Vt.has(r))) {
          e = Tn(n, e), e = Ys(t, e, 1), t = Bt(t, e, 1), e = Ue(), t !== null && (Vn(t, 1, e), Ge(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Af(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ue(), e.pingedLanes |= e.suspendedLanes & n, Pe === e && (Te & n) === n && (Ne === 4 || Ne === 3 && (Te & 130023424) === Te && 500 > ke() - gi ? un(e, 0) : vi |= n), Ge(e, t);
  }
  function Ra(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Fr, Fr <<= 1, (Fr & 130023424) === 0 && (Fr = 4194304)));
    var n = Ue();
    e = Ct(e, t), e !== null && (Vn(e, t, n), Ge(e, n));
  }
  function $f(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ra(e, n);
  }
  function Uf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(f(314));
    }
    r !== null && r.delete(t), Ra(e, n);
  }
  var Ta;
  Ta = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || We.current) Qe = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Qe = !1, zf(e, t, n);
      Qe = (e.flags & 131072) !== 0;
    }
    else Qe = !1, he && (t.flags & 1048576) !== 0 && cs(t, rl, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        yl(e, t), e = t.pendingProps;
        var l = _n(t, Me.current);
        jn(t, n), l = Yo(null, t, r, e, l, n);
        var o = Xo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ve(r) ? (o = !0, el(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ho(t), l.updater = vl, t.stateNode = l, l._reactInternals = t, ti(t, r, e, n), t = oi(null, t, r, !0, o, n)) : (t.tag = 0, he && o && To(t), $e(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (yl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Bf(r), e = dt(r, e), l) {
            case 0:
              t = li(null, t, r, e, n);
              break e;
            case 1:
              t = ra(null, t, r, e, n);
              break e;
            case 11:
              t = qs(null, t, r, e, n);
              break e;
            case 14:
              t = bs(null, t, r, dt(r.type, e), n);
              break e;
          }
          throw Error(f(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), li(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), ra(e, t, r, l, n);
      case 3:
        e: {
          if (la(t), e === null) throw Error(f(387));
          r = t.pendingProps, o = t.memoizedState, l = o.element, ws(e, t), al(t, r, null, n);
          var i = t.memoizedState;
          if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = Tn(Error(f(423)), t), t = oa(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Tn(Error(f(424)), t), t = oa(e, t, r, n, l);
            break e;
          } else for (tt = It(t.stateNode.containerInfo.firstChild), et = t, he = !0, ft = null, n = gs(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Nn(), r === l) {
              t = zt(e, t, n);
              break e;
            }
            $e(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Ss(t), e === null && Mo(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, Co(r, l) ? i = null : o !== null && Co(r, o) && (t.flags |= 32), na(e, t), $e(e, t, i, n), t.child;
      case 6:
        return e === null && Mo(t), null;
      case 13:
        return ia(e, t, n);
      case 4:
        return Bo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = zn(t, null, r, n) : $e(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), qs(e, t, r, l, n);
      case 7:
        return $e(e, t, t.pendingProps, n), t.child;
      case 8:
        return $e(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return $e(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, ce(il, r._currentValue), r._currentValue = i, o !== null) if (ct(o.value, i)) {
            if (o.children === l.children && !We.current) {
              t = zt(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var u = o.dependencies;
            if (u !== null) {
              i = o.child;
              for (var s = u.firstContext; s !== null; ) {
                if (s.context === r) {
                  if (o.tag === 1) {
                    s = Nt(-1, n & -n), s.tag = 2;
                    var m = o.updateQueue;
                    if (m !== null) {
                      m = m.shared;
                      var k = m.pending;
                      k === null ? s.next = s : (s.next = k.next, k.next = s), m.pending = s;
                    }
                  }
                  o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), $o(
                    o.return,
                    n,
                    t
                  ), u.lanes |= n;
                  break;
                }
                s = s.next;
              }
            } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (i = o.return, i === null) throw Error(f(341));
              i.lanes |= n, u = i.alternate, u !== null && (u.lanes |= n), $o(i, n, t), i = o.sibling;
            } else i = o.child;
            if (i !== null) i.return = o;
            else for (i = o; i !== null; ) {
              if (i === t) {
                i = null;
                break;
              }
              if (o = i.sibling, o !== null) {
                o.return = i.return, i = o;
                break;
              }
              i = i.return;
            }
            o = i;
          }
          $e(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, jn(t, n), l = ot(l), r = r(l), t.flags |= 1, $e(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = dt(r, t.pendingProps), l = dt(r.type, l), bs(e, t, r, l, n);
      case 15:
        return ea(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), yl(e, t), t.tag = 1, Ve(r) ? (e = !0, el(t)) : e = !1, jn(t, n), Qs(t, r, l), ti(t, r, l, n), oi(null, t, r, !0, e, n);
      case 19:
        return sa(e, t, n);
      case 22:
        return ta(e, t, n);
    }
    throw Error(f(156, t.tag));
  };
  function La(e, t) {
    return fu(e, t);
  }
  function Hf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function st(e, t, n, r) {
    return new Hf(e, t, n, r);
  }
  function Ci(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Bf(e) {
    if (typeof e == "function") return Ci(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Be) return 11;
      if (e === Je) return 14;
    }
    return 2;
  }
  function Yt(e, t) {
    var n = e.alternate;
    return n === null ? (n = st(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function jl(e, t, n, r, l, o) {
    var i = 2;
    if (r = e, typeof e == "function") Ci(e) && (i = 1);
    else if (typeof e == "string") i = 5;
    else e: switch (e) {
      case ue:
        return an(n.children, l, o, t);
      case fe:
        i = 8, l |= 8;
        break;
      case Xe:
        return e = st(12, n, t, l | 2), e.elementType = Xe, e.lanes = o, e;
      case Ae:
        return e = st(13, n, t, l), e.elementType = Ae, e.lanes = o, e;
      case Ze:
        return e = st(19, n, t, l), e.elementType = Ze, e.lanes = o, e;
      case ne:
        return Rl(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case He:
            i = 10;
            break e;
          case Le:
            i = 9;
            break e;
          case Be:
            i = 11;
            break e;
          case Je:
            i = 14;
            break e;
          case Oe:
            i = 16, r = null;
            break e;
        }
        throw Error(f(130, e == null ? e : typeof e, ""));
    }
    return t = st(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function an(e, t, n, r) {
    return e = st(7, e, r, t), e.lanes = n, e;
  }
  function Rl(e, t, n, r) {
    return e = st(22, e, r, t), e.elementType = ne, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ni(e, t, n) {
    return e = st(6, e, null, t), e.lanes = n, e;
  }
  function zi(e, t, n) {
    return t = st(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Wf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = bl(0), this.expirationTimes = bl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Pi(e, t, n, r, l, o, i, u, s) {
    return e = new Wf(e, t, n, u, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = st(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ho(o), e;
  }
  function Vf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: se, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Oa(e) {
    if (!e) return $t;
    e = e._reactInternals;
    e: {
      if (Zt(e) !== e || e.tag !== 1) throw Error(f(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ve(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(f(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Ve(n)) return us(e, n, t);
    }
    return t;
  }
  function Ma(e, t, n, r, l, o, i, u, s) {
    return e = Pi(n, r, !0, e, l, o, i, u, s), e.context = Oa(null), n = e.current, r = Ue(), l = Kt(n), o = Nt(r, l), o.callback = t ?? null, Bt(n, o, l), e.current.lanes = l, Vn(e, l, r), Ge(e, r), e;
  }
  function Tl(e, t, n, r) {
    var l = t.current, o = Ue(), i = Kt(l);
    return n = Oa(n), t.context === null ? t.context = n : t.pendingContext = n, t = Nt(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Bt(l, t, i), e !== null && (ht(e, l, i, o), sl(e, l, i)), i;
  }
  function Ll(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Fa(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ji(e, t) {
    Fa(e, t), (e = e.alternate) && Fa(e, t);
  }
  function Qf() {
    return null;
  }
  var Da = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Ri(e) {
    this._internalRoot = e;
  }
  Ol.prototype.render = Ri.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(f(409));
    Tl(e, t, null, null);
  }, Ol.prototype.unmount = Ri.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      on(function() {
        Tl(null, e, null, null);
      }), t[xt] = null;
    }
  };
  function Ol(e) {
    this._internalRoot = e;
  }
  Ol.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = wu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Mt.length && t !== 0 && t < Mt[n].priority; n++) ;
      Mt.splice(n, 0, e), n === 0 && Su(e);
    }
  };
  function Ti(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ml(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Ia() {
  }
  function Kf(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var m = Ll(i);
          o.call(m);
        };
      }
      var i = Ma(t, r, e, 0, null, !1, !1, "", Ia);
      return e._reactRootContainer = i, e[xt] = i.current, lr(e.nodeType === 8 ? e.parentNode : e), on(), i;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var u = r;
      r = function() {
        var m = Ll(s);
        u.call(m);
      };
    }
    var s = Pi(e, 0, !1, null, null, !1, !1, "", Ia);
    return e._reactRootContainer = s, e[xt] = s.current, lr(e.nodeType === 8 ? e.parentNode : e), on(function() {
      Tl(t, s, n, r);
    }), s;
  }
  function Fl(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var i = o;
      if (typeof l == "function") {
        var u = l;
        l = function() {
          var s = Ll(i);
          u.call(s);
        };
      }
      Tl(t, i, e, l);
    } else i = Kf(n, t, e, l, r);
    return Ll(i);
  }
  gu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Wn(t.pendingLanes);
          n !== 0 && (eo(t, n | 1), Ge(t, ke()), (q & 6) === 0 && (Mn = ke() + 500, Ut()));
        }
        break;
      case 13:
        on(function() {
          var r = Ct(e, 1);
          if (r !== null) {
            var l = Ue();
            ht(r, e, 1, l);
          }
        }), ji(e, 1);
    }
  }, to = function(e) {
    if (e.tag === 13) {
      var t = Ct(e, 134217728);
      if (t !== null) {
        var n = Ue();
        ht(t, e, 134217728, n);
      }
      ji(e, 134217728);
    }
  }, yu = function(e) {
    if (e.tag === 13) {
      var t = Kt(e), n = Ct(e, t);
      if (n !== null) {
        var r = Ue();
        ht(n, e, t, r);
      }
      ji(e, t);
    }
  }, wu = function() {
    return le;
  }, ku = function(e, t) {
    var n = le;
    try {
      return le = e, t();
    } finally {
      le = n;
    }
  }, Gl = function(e, t, n) {
    switch (t) {
      case "input":
        if ($l(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = qr(r);
              if (!l) throw Error(f(90));
              Vi(r), $l(r, l);
            }
          }
        }
        break;
      case "textarea":
        Xi(e, n);
        break;
      case "select":
        t = n.value, t != null && fn(e, !!n.multiple, t, !1);
    }
  }, lu = Si, ou = on;
  var Gf = { usingClientEntryPoint: !1, Events: [ur, xn, qr, nu, ru, Si] }, xr = { findFiberByHostInstance: Jt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Yf = { bundleType: xr.bundleType, version: xr.version, rendererPackageName: xr.rendererPackageName, rendererConfig: xr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: J.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = au(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: xr.findFiberByHostInstance || Qf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Dl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Dl.isDisabled && Dl.supportsFiber) try {
      Or = Dl.inject(Yf), vt = Dl;
    } catch {
    }
  }
  return Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Gf, Ye.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Ti(t)) throw Error(f(200));
    return Vf(e, t, null, n);
  }, Ye.createRoot = function(e, t) {
    if (!Ti(e)) throw Error(f(299));
    var n = !1, r = "", l = Da;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Pi(e, 1, !1, null, null, n, !1, r, l), e[xt] = t.current, lr(e.nodeType === 8 ? e.parentNode : e), new Ri(t);
  }, Ye.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(f(188)) : (e = Object.keys(e).join(","), Error(f(268, e)));
    return e = au(t), e = e === null ? null : e.stateNode, e;
  }, Ye.flushSync = function(e) {
    return on(e);
  }, Ye.hydrate = function(e, t, n) {
    if (!Ml(t)) throw Error(f(200));
    return Fl(null, e, t, !0, n);
  }, Ye.hydrateRoot = function(e, t, n) {
    if (!Ti(e)) throw Error(f(405));
    var r = n != null && n.hydratedSources || null, l = !1, o = "", i = Da;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = Ma(t, null, e, 1, n ?? null, l, !1, o, i), e[xt] = t.current, lr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Ol(t);
  }, Ye.render = function(e, t, n) {
    if (!Ml(t)) throw Error(f(200));
    return Fl(null, e, t, !1, n);
  }, Ye.unmountComponentAtNode = function(e) {
    if (!Ml(e)) throw Error(f(40));
    return e._reactRootContainer ? (on(function() {
      Fl(null, null, e, !1, function() {
        e._reactRootContainer = null, e[xt] = null;
      });
    }), !0) : !1;
  }, Ye.unstable_batchedUpdates = Si, Ye.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ml(n)) throw Error(f(200));
    if (e == null || e._reactInternals === void 0) throw Error(f(38));
    return Fl(e, t, n, !1, r);
  }, Ye.version = "18.3.1-next-f1338f8080-20240426", Ye;
}
var Wa;
function td() {
  if (Wa) return Oi.exports;
  Wa = 1;
  function h() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h);
      } catch (v) {
        console.error(v);
      }
  }
  return h(), Oi.exports = ed(), Oi.exports;
}
var Va;
function nd() {
  if (Va) return Il;
  Va = 1;
  var h = td();
  return Il.createRoot = h.createRoot, Il.hydrateRoot = h.hydrateRoot, Il;
}
var Za = nd(), Di = { exports: {} }, Sr = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qa;
function rd() {
  if (Qa) return Sr;
  Qa = 1;
  var h = Hi(), v = Symbol.for("react.element"), f = Symbol.for("react.fragment"), C = Object.prototype.hasOwnProperty, _ = h.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, B = { key: !0, ref: !0, __self: !0, __source: !0 };
  function A(N, R, G) {
    var U, W = {}, Q = null, M = null;
    G !== void 0 && (Q = "" + G), R.key !== void 0 && (Q = "" + R.key), R.ref !== void 0 && (M = R.ref);
    for (U in R) C.call(R, U) && !B.hasOwnProperty(U) && (W[U] = R[U]);
    if (N && N.defaultProps) for (U in R = N.defaultProps, R) W[U] === void 0 && (W[U] = R[U]);
    return { $$typeof: v, type: N, key: Q, ref: M, props: W, _owner: _.current };
  }
  return Sr.Fragment = f, Sr.jsx = A, Sr.jsxs = A, Sr;
}
var Ka;
function ld() {
  return Ka || (Ka = 1, Di.exports = rd()), Di.exports;
}
var g = ld();
const _r = {
  temperature: "sensor",
  rate_of_change: "sensor",
  phase: "sensor",
  recommendation: "sensor",
  burn_duration: "sensor",
  peak_temperature: "sensor",
  burn_active: "binary_sensor",
  overtemperature: "binary_sensor",
  stove_fan: "fan"
};
function $i() {
  return Object.fromEntries(Object.keys(_r).map((h) => [h, null]));
}
function Ja(h, v = {}) {
  const f = $i(), C = v.entities && typeof v.entities == "object" && !Array.isArray(v.entities) ? v.entities : {}, _ = {};
  for (const R of Object.keys(_r)) {
    const G = typeof C[R] == "string" ? C[R].trim() : "";
    G && h.states?.[G] && (_[R] = G);
  }
  const B = {};
  for (const [R, G] of Object.entries(h.entities || {})) {
    if (G?.platform !== "flueguard") continue;
    const U = G.translation_key;
    if (!U || !(U in _r) || _r[U] !== R.split(".")[0]) continue;
    const W = G.config_entry_id || "_";
    (B[W] ||= {})[U] = R;
  }
  const A = v.entity || _.temperature || _.phase || _.burn_active || Object.values(_)[0];
  let N = null;
  for (const R of Object.values(B)) {
    if (A && Object.values(R).includes(A)) {
      N = R;
      break;
    }
    (!N || Object.keys(R).length > Object.keys(N).length) && (N = R);
  }
  return { ...f, ...N || {}, ..._ };
}
const od = {
  title: "KaminOfenWaechter",
  phase: {
    idle: "Aus",
    ignition: "Anzünden",
    main: "Hauptabbrand",
    burnout: "Ausbrand"
  },
  recommendation: {
    wait: "Keine Aktivität",
    air_open: "Luft offen lassen",
    hold: "Halten – alles gut",
    reduce_air: "Luft drosseln",
    add_fuel: "Nachlegen",
    let_burn_out: "Ausbrennen lassen"
  },
  recHint: {
    wait: "Ofen ist kalt – Zeit für ein neues Feuer.",
    air_open: "Luftklappen offen, damit das Feuer angeht.",
    hold: "Optimales Band – nichts tun.",
    reduce_air: "Primärluft drosseln, sonst geht die Wärme hoch.",
    add_fuel: "Glut vorhanden? 1–2 Scheite nachlegen.",
    let_burn_out: "Ausbrennen lassen – Glut ausnutzen."
  },
  peak: "Spitze",
  burnTime: "Abbrand",
  rate: "Änderung",
  flue: "Rauchgas",
  fan: {
    title: "Ofenventilator",
    auto: "Automatik",
    boost: "Boost",
    off: "Aus",
    on: "Ein",
    reason: {
      off: "aus – Rauchgas zu kühl",
      ramp: "folgt der Rauchgastemperatur",
      overtemp: "Übertemperatur – volle Drehzahl",
      night: "Nachtmodus-Grenze",
      room: "Raum warm genug",
      night_room: "Nachtmodus + Raum warm",
      manual: "Handsteuerung aktiv"
    },
    override: "Handsteuerung",
    autoTarget: "Automatik-Ziel"
  },
  unavailable: "Sensor nicht verfügbar",
  history: "Verlauf",
  historyEmpty: "Noch keine Verlaufsdaten.",
  noEntry: "Keine KaminOfenWaechter-Entitäten gefunden – Entität in den Card-Optionen setzen.",
  active: "Abbrand aktiv",
  inactive: "Kein Abbrand",
  overtemp: "Übertemperatur",
  status: "Status"
}, id = {
  title: "KaminOfenWaechter",
  phase: {
    idle: "Idle",
    ignition: "Ignition",
    main: "Main burn",
    burnout: "Burnout"
  },
  recommendation: {
    wait: "No activity",
    air_open: "Keep air open",
    hold: "Hold – all good",
    reduce_air: "Reduce air",
    add_fuel: "Reload",
    let_burn_out: "Let it burn out"
  },
  recHint: {
    wait: "Stove is cold – time for a new fire.",
    air_open: "Keep the air vents open so the fire catches.",
    hold: "Optimal band – nothing to do.",
    reduce_air: "Close primary air, or heat goes up the chimney.",
    add_fuel: "Embers left? Add one or two logs.",
    let_burn_out: "Let it burn out – use the embers."
  },
  peak: "Peak",
  burnTime: "Burn",
  rate: "Change",
  flue: "Flue gas",
  fan: {
    title: "Stove fan",
    auto: "Auto",
    boost: "Boost",
    off: "Off",
    on: "On",
    reason: {
      off: "off – flue gas too cool",
      ramp: "follows flue gas temperature",
      overtemp: "overtemperature – full speed",
      night: "night mode limit",
      room: "room is warm enough",
      night_room: "night mode + warm room",
      manual: "manual override"
    },
    override: "Manual",
    autoTarget: "Auto target"
  },
  unavailable: "Sensor unavailable",
  history: "History",
  historyEmpty: "No history data yet.",
  noEntry: "No KaminOfenWaechter entities found – set an entity in the card options.",
  active: "Burn active",
  inactive: "No burn",
  overtemp: "Overtemperature",
  status: "Status"
};
function Nr(h) {
  return (h || "").toLowerCase().startsWith("de") ? od : id;
}
function ud(h) {
  const v = Math.max(0, Math.round(h || 0)), f = Math.floor(v / 3600), C = Math.floor(v % 3600 / 60), _ = v % 60;
  return f > 0 ? `${f}:${String(C).padStart(2, "0")} h` : `${C}:${String(_).padStart(2, "0")} min`;
}
function sd(h) {
  const v = Math.max(0, Math.round(h || 0)), f = Math.floor(v / 60), C = v % 60;
  return `${f}:${String(C).padStart(2, "0")}`;
}
const ad = {
  cold: 100,
  refuel: 150,
  optimal_low: 180,
  optimal_high: 350,
  warn: 450
}, Ga = {
  wait: "mdi:progress-clock",
  air_open: "mdi:weather-windy",
  hold: "mdi:check-circle-outline",
  reduce_air: "mdi:tune-vertical",
  add_fuel: "mdi:log",
  let_burn_out: "mdi:timelapse"
};
function cd(h = 1e3, v = !0) {
  const [f, C] = Se.useState(0);
  return Se.useEffect(() => {
    if (!v) return;
    const _ = setInterval(() => C((B) => B + 1), h);
    return () => clearInterval(_);
  }, [h, v]), f;
}
const fd = 300, dd = 172, Dn = 118, jt = 150, Rt = 148;
function Er(h, v) {
  const f = h * Math.PI / 180;
  return [jt + v * Math.cos(f), Rt + v * Math.sin(f)];
}
function cn(h, v) {
  return 180 + Math.max(0, Math.min(1, h / v)) * 180;
}
function pd(h, v) {
  return cn(h, v) - 270;
}
function md(h, v, f, C) {
  const _ = Er(cn(h, f), C), B = Er(cn(v, f), C), A = cn(v, f) - cn(h, f) > 180 ? 1 : 0;
  return `M ${_[0].toFixed(2)} ${_[1].toFixed(2)} A ${C} ${C} 0 ${A} 1 ${B[0].toFixed(2)} ${B[1].toFixed(2)}`;
}
function hd({ value: h, peak: v, max: f, thresholds: C, lang: _, needleFast: B }) {
  const A = Nr(_), N = new Intl.NumberFormat(_ || "de", { maximumFractionDigits: 1 }), R = [
    { from: 0, to: C.cold, color: "var(--kfw-cold)" },
    { from: C.cold, to: C.optimal_low, color: "var(--kfw-amber)" },
    { from: C.optimal_low, to: C.optimal_high, color: "var(--kfw-green)" },
    { from: C.optimal_high, to: C.warn, color: "var(--kfw-orange)" },
    { from: C.warn, to: f, color: "var(--kfw-red)" }
  ], G = pd(h, f), U = Er(cn(v, f), Dn + 10);
  return /* @__PURE__ */ g.jsx("div", { className: "gauge-wrap", children: /* @__PURE__ */ g.jsxs(
    "svg",
    {
      className: "gauge-svg",
      viewBox: `0 0 ${fd} ${dd}`,
      role: "img",
      "aria-label": `${A.flue}: ${N.format(h)} °C`,
      children: [
        R.map(
          (W, Q) => W.to > W.from ? /* @__PURE__ */ g.jsx(
            "path",
            {
              d: md(W.from, W.to, f, Dn),
              fill: "none",
              style: { stroke: W.color },
              strokeWidth: 13,
              strokeLinecap: "butt",
              opacity: 0.85
            },
            Q
          ) : null
        ),
        v > C.cold && /* @__PURE__ */ g.jsx("circle", { cx: U[0], cy: U[1], r: 4, style: { fill: "var(--kfw-text-dim)" } }),
        [0, 0.25, 0.5, 0.75, 1].map((W) => {
          const Q = cn(W * f, f), [M, K] = Er(Q, Dn - 11), [H, V] = Er(Q, Dn - 17);
          return /* @__PURE__ */ g.jsx(
            "line",
            {
              x1: M,
              y1: K,
              x2: H,
              y2: V,
              strokeWidth: 1.5,
              style: { stroke: "var(--kfw-text-dim)" }
            },
            W
          );
        }),
        /* @__PURE__ */ g.jsxs(
          "g",
          {
            className: B ? "gauge-needle-fast" : "gauge-needle",
            style: { transform: `rotate(${G}deg)`, transformOrigin: `${jt}px ${Rt}px` },
            children: [
              /* @__PURE__ */ g.jsx(
                "line",
                {
                  x1: jt,
                  y1: Rt,
                  x2: jt,
                  y2: Rt - Dn + 26,
                  strokeWidth: 3.5,
                  strokeLinecap: "round",
                  style: { stroke: "var(--kfw-text)" }
                }
              ),
              /* @__PURE__ */ g.jsx("circle", { cx: jt, cy: Rt - Dn + 26, r: 3.5, style: { fill: "var(--kfw-fire)" } })
            ]
          }
        ),
        /* @__PURE__ */ g.jsx("circle", { cx: jt, cy: Rt, r: 7, style: { fill: "var(--kfw-text)" } }),
        /* @__PURE__ */ g.jsx("text", { x: jt, y: Rt - 58, textAnchor: "middle", className: "gauge-center-temp", children: N.format(h) }),
        /* @__PURE__ */ g.jsxs("text", { x: jt, y: Rt - 42, textAnchor: "middle", className: "gauge-center-unit", children: [
          "°C · ",
          A.flue
        ] }),
        /* @__PURE__ */ g.jsxs("text", { x: jt, y: Rt + 18, textAnchor: "middle", className: "gauge-center-label", children: [
          N.format(0),
          " – ",
          N.format(f),
          " °C"
        ] })
      ]
    }
  ) });
}
function vd({ hass: h, entity: v, hours: f, thresholds: C, max: _, lang: B }) {
  const [A, N] = Se.useState(null), R = Se.useRef(!0), G = Se.useRef(h);
  G.current = h;
  const U = !!h;
  Se.useEffect(() => (R.current = !0, () => {
    R.current = !1;
  }), []), Se.useEffect(() => {
    if (!U || !v) {
      N(null);
      return;
    }
    let oe = !1;
    N(null);
    const J = () => {
      const se = G.current;
      if (!se) return;
      const ue = new Date(Date.now() - f * 36e5).toISOString();
      se.callApi(
        "GET",
        `history/period/${ue}?filter_entity_id=${v}&minimal_response&no_attributes`
      ).then((fe) => {
        if (oe || !R.current) return;
        const He = (Array.isArray(fe?.[0]) ? fe[0] : []).map((Le) => ({
          x: new Date(Le.last_changed || Le.last_updated).getTime(),
          v: parseFloat(Le.state)
        })).filter((Le) => Number.isFinite(Le.x) && Number.isFinite(Le.v));
        N(He.length >= 2 ? He : []);
      }).catch(() => {
        !oe && R.current && N([]);
      });
    };
    J();
    const ie = setInterval(J, 10 * 6e4);
    return () => {
      oe = !0, clearInterval(ie);
    };
  }, [U, v, f]);
  const W = Nr(B);
  if (!v) return null;
  const Q = 320, M = 72, K = 4;
  let H = null, V = null, Ee = null;
  if (A && A.length >= 2) {
    const oe = A[0].x, J = Date.now(), ie = Math.max(_, ...A.map((fe) => fe.v)) * 1.05, se = (fe) => [
      K + (fe.x - oe) / Math.max(1, J - oe) * (Q - 2 * K),
      M - K - Math.max(0, fe.v) / ie * (M - 2 * K)
    ], ue = A.map(se);
    H = "M " + ue.map((fe) => `${fe[0].toFixed(1)} ${fe[1].toFixed(1)}`).join(" L "), V = `${H} L ${ue[ue.length - 1][0].toFixed(1)} ${M - K} L ${ue[0][0].toFixed(1)} ${M - K} Z`, Ee = A[A.length - 1].v;
  }
  const ye = (oe) => {
    if (!A || A.length < 2) return 0;
    const J = Math.max(_, ...A.map((ie) => ie.v)) * 1.05;
    return M - K - oe / J * (M - 2 * K);
  };
  return /* @__PURE__ */ g.jsxs("div", { className: "history-block", children: [
    /* @__PURE__ */ g.jsx("div", { className: "block-title", children: W.history }),
    A === null ? null : A.length < 2 ? /* @__PURE__ */ g.jsx("div", { className: "block-title", style: { textTransform: "none" }, children: W.historyEmpty }) : /* @__PURE__ */ g.jsxs("svg", { className: "history-svg", viewBox: `0 0 ${Q} ${M}`, preserveAspectRatio: "none", children: [
      /* @__PURE__ */ g.jsx("defs", { children: /* @__PURE__ */ g.jsxs("linearGradient", { id: "kfwHistGrad", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ g.jsx("stop", { offset: "0%", style: { stopColor: "var(--kfw-fire)", stopOpacity: 0.45 } }),
        /* @__PURE__ */ g.jsx("stop", { offset: "100%", style: { stopColor: "var(--kfw-fire)", stopOpacity: 0.05 } })
      ] }) }),
      C.optimal_low < _ && /* @__PURE__ */ g.jsx("line", { x1: 0, x2: Q, y1: ye(C.optimal_low), y2: ye(C.optimal_low), strokeDasharray: "3 4", strokeWidth: 1, opacity: 0.7, style: { stroke: "var(--kfw-green)" } }),
      C.warn < _ && /* @__PURE__ */ g.jsx("line", { x1: 0, x2: Q, y1: ye(C.warn), y2: ye(C.warn), strokeDasharray: "3 4", strokeWidth: 1, opacity: 0.7, style: { stroke: "var(--kfw-red)" } }),
      /* @__PURE__ */ g.jsx("path", { d: V, style: { fill: "url(#kfwHistGrad)" } }),
      /* @__PURE__ */ g.jsx("path", { d: H, fill: "none", strokeWidth: 1.8, style: { stroke: "var(--kfw-fire)" } })
    ] }),
    Ee !== null && /* @__PURE__ */ g.jsxs("div", { className: "block-title", style: { textTransform: "none", marginTop: 2 }, children: [
      new Intl.NumberFormat(B || "de", { maximumFractionDigits: 0 }).format(Math.max(0, Ee)),
      " °C"
    ] })
  ] });
}
function gd({ hass: h, fanEntity: v, lang: f, tick: C }) {
  const _ = Nr(f), [B, A] = Se.useState(!1), N = h.states[v];
  if (!N) return null;
  const R = N.attributes || {}, G = ["unknown", "unavailable"].includes(N.state), U = typeof R.percentage == "number" ? R.percentage : null, W = R.auto !== !1, Q = R.preset_mode || "auto", M = R.reason || "off", K = !G && (U ?? 0) > 0;
  let H = null;
  if (!W && R.override_until) {
    const ie = new Date(R.override_until).getTime();
    Number.isFinite(ie) && (H = Math.max(0, (ie - Date.now()) / 1e3));
  }
  const V = 34, Ee = 2 * Math.PI * V, ye = U !== null ? Math.max(0, Math.min(100, U)) / 100 : K ? 1 : 0, oe = (ie, se) => {
    A(!0), Promise.resolve(
      h.callService("fan", ie, { entity_id: v, ...se })
    ).catch((ue) => {
      console.warn("KaminOfenWaechter: fan service call failed", ue);
    }).finally(() => A(!1));
  }, J = typeof R.auto_percentage == "number" ? R.auto_percentage : null;
  return /* @__PURE__ */ g.jsxs("div", { className: "fan-block", children: [
    /* @__PURE__ */ g.jsx("div", { className: "block-title", children: _.fan.title }),
    /* @__PURE__ */ g.jsxs("div", { className: "fan-row", children: [
      /* @__PURE__ */ g.jsxs("div", { className: "fan-ring", children: [
        /* @__PURE__ */ g.jsxs("svg", { viewBox: "0 0 84 84", width: "84", height: "84", children: [
          /* @__PURE__ */ g.jsx("circle", { cx: "42", cy: "42", r: V, fill: "none", strokeWidth: "7", style: { stroke: "var(--kfw-divider)" } }),
          ye > 0 && /* @__PURE__ */ g.jsx(
            "circle",
            {
              cx: "42",
              cy: "42",
              r: V,
              fill: "none",
              strokeWidth: "7",
              strokeLinecap: "round",
              strokeDasharray: `${(Ee * ye).toFixed(1)} ${Ee.toFixed(1)}`,
              style: {
                transition: "stroke-dasharray .6s ease",
                stroke: M === "overtemp" ? "var(--kfw-red)" : "var(--kfw-accent)"
              }
            }
          )
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "fan-center", children: [
          /* @__PURE__ */ g.jsx("span", { className: "fan-pct", children: U !== null ? `${U} %` : K ? _.fan.on : "—" }),
          /* @__PURE__ */ g.jsx("span", { className: "fan-reason", children: _.fan.reason[M] || M })
        ] })
      ] }),
      /* @__PURE__ */ g.jsxs("div", { className: "fan-controls", children: [
        /* @__PURE__ */ g.jsxs("div", { className: "fan-presets", children: [
          /* @__PURE__ */ g.jsxs(
            "button",
            {
              className: `fan-btn ${Q === "auto" ? "active" : ""}`,
              disabled: B || G,
              onClick: () => oe("set_preset_mode", { preset_mode: "auto" }),
              children: [
                /* @__PURE__ */ g.jsx("ha-icon", { icon: "mdi:autorenew", style: { fontSize: "1rem" } }),
                " ",
                _.fan.auto
              ]
            }
          ),
          /* @__PURE__ */ g.jsxs(
            "button",
            {
              className: `fan-btn ${Q === "boost" ? "active" : ""}`,
              disabled: B || G,
              onClick: () => oe("set_preset_mode", { preset_mode: "boost" }),
              children: [
                /* @__PURE__ */ g.jsx("ha-icon", { icon: "mdi:fast-forward", style: { fontSize: "1rem" } }),
                " ",
                _.fan.boost
              ]
            }
          ),
          /* @__PURE__ */ g.jsxs(
            "button",
            {
              className: `fan-btn ${Q === "off" ? "active" : ""}`,
              disabled: B || G,
              onClick: () => oe("set_preset_mode", { preset_mode: "off" }),
              children: [
                /* @__PURE__ */ g.jsx("ha-icon", { icon: "mdi:fan-off", style: { fontSize: "1rem" } }),
                " ",
                _.fan.off
              ]
            }
          )
        ] }),
        /* @__PURE__ */ g.jsx("div", { className: "fan-meta", children: /* @__PURE__ */ g.jsxs("span", { children: [
          /* @__PURE__ */ g.jsx("ha-icon", { icon: K ? "mdi:fan" : "mdi:fan-off", style: { fontSize: ".9rem", verticalAlign: "-2px", display: K ? "inline" : "none" } }),
          W ? `${_.fan.autoTarget}: ${J !== null ? `${J} %` : "—"}` : `${_.fan.override}: ${H !== null ? sd(H) : "—"}${J !== null ? ` · ${_.fan.autoTarget} ${J} %` : ""}`
        ] }) })
      ] })
    ] })
  ] });
}
function yd({ hass: h, config: v }) {
  const f = Se.useRef(null), C = h.language || "de", _ = Nr(C), [B, A] = Se.useState(0), N = Se.useMemo(
    () => Ja(h, v),
    // hass selbst ändert sich laufend; die Registry-Zuordnung nur bei relevanten Feldern neu bauen.
    [h && h.entities, v, B]
  );
  Se.useEffect(() => {
    if (N.temperature || B >= 3) return;
    const ne = setTimeout(() => A((E) => E + 1), 4e3);
    return () => clearTimeout(ne);
  }, [N.temperature, B]);
  const R = N.temperature ? h.states[N.temperature] : null, G = { ...ad, ...v.thresholds || {} }, U = Number(v.gauge_max) > 0 ? Number(v.gauge_max) : 600, W = Number(v.hours_to_show) > 0 ? Number(v.hours_to_show) : 12, Q = v.show_history !== !1, M = v.show_fan !== !1, K = (ne) => {
    const E = ne ? h.states[ne] : null;
    if (!E) return null;
    const F = parseFloat(E.state);
    return Number.isFinite(F) ? F : null;
  }, H = K(N.temperature), V = K(N.rate_of_change), Ee = K(N.peak_temperature) ?? 0, ye = N.burn_duration ? h.states[N.burn_duration] : null, oe = K(N.burn_duration) ?? 0, J = N.phase ? h.states[N.phase]?.state : "idle", ie = N.recommendation ? h.states[N.recommendation]?.state : "wait", se = N.burn_active ? h.states[N.burn_active]?.state === "on" : J !== "idle", ue = N.overtemperature ? h.states[N.overtemperature]?.state === "on" : H !== null && H >= G.warn, fe = !R || ["unknown", "unavailable"].includes(R.state), Xe = N.stove_fan ? h.states[N.stove_fan] : null, He = !!(Xe && Xe.attributes?.auto === !1 && Xe.attributes?.override_until), Le = cd(1e3, se || He);
  Se.useEffect(() => {
    f.current?.classList.toggle("alert", !!ue);
  }, [ue]);
  const Be = ye ? new Date(ye.last_changed || ye.last_updated).getTime() : null, Ae = oe > 0 && Be && Number.isFinite(Be) ? oe + Math.max(0, (Date.now() - Be) / 1e3) : oe, Ze = Se.useMemo(() => {
    const ne = N.temperature ? h.entities?.[N.temperature] : null;
    return ne?.device_id && h.devices?.[ne.device_id]?.name ? h.devices[ne.device_id].name : R?.attributes?.friendly_name ? String(R.attributes.friendly_name).replace(/ Rauchgastemperatur.*$/i, "").replace(/ flue gas.*$/i, "").trim() : _.title;
  }, [N.temperature, h.entities, h.devices, R, _.title]);
  if (!N.temperature)
    return /* @__PURE__ */ g.jsx("ha-card", { children: /* @__PURE__ */ g.jsxs("div", { className: "error-banner", children: [
      /* @__PURE__ */ g.jsx("ha-icon", { icon: "mdi:alert-circle-outline" }),
      _.noEntry
    ] }) });
  const Je = new Intl.NumberFormat(C, { maximumFractionDigits: 1, minimumFractionDigits: 1 }), Oe = V === null ? "" : V >= 0.2 ? "rate-up" : V <= -0.2 ? "rate-down" : "";
  return /* @__PURE__ */ g.jsxs("ha-card", { ref: f, children: [
    /* @__PURE__ */ g.jsxs("div", { className: "header", children: [
      /* @__PURE__ */ g.jsx("span", { className: `fire-icon ${se ? "pulse" : ""}`, children: /* @__PURE__ */ g.jsx("ha-icon", { icon: se ? "mdi:fire" : "mdi:fireplace-off" }) }),
      /* @__PURE__ */ g.jsx("span", { className: "name", children: Ze }),
      /* @__PURE__ */ g.jsxs("span", { className: `phase-chip phase-${J}`, children: [
        /* @__PURE__ */ g.jsx("span", { className: "dot" }),
        _.phase[J] || J
      ] })
    ] }),
    fe ? /* @__PURE__ */ g.jsxs("div", { className: "error-banner", children: [
      /* @__PURE__ */ g.jsx("ha-icon", { icon: "mdi:thermometer-off" }),
      _.unavailable
    ] }) : /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      /* @__PURE__ */ g.jsx(hd, { value: H, peak: Ee, max: U, thresholds: G, lang: C, needleFast: !1 }),
      V !== null && /* @__PURE__ */ g.jsxs("div", { className: "rate-row", children: [
        /* @__PURE__ */ g.jsx("ha-icon", { icon: V >= 0 ? "mdi:arrow-up-bold" : "mdi:arrow-down-bold", style: { fontSize: ".9rem" } }),
        /* @__PURE__ */ g.jsxs("span", { className: `rate-value ${Oe}`, children: [
          V >= 0 ? "+" : "",
          Je.format(V),
          " °C/min"
        ] }),
        /* @__PURE__ */ g.jsxs("span", { children: [
          "· ",
          _.rate
        ] })
      ] }),
      /* @__PURE__ */ g.jsxs("div", { className: `recommendation rec-${ie}`, children: [
        /* @__PURE__ */ g.jsx("ha-icon", { icon: Ga[ie] || Ga.wait }),
        /* @__PURE__ */ g.jsxs("div", { children: [
          /* @__PURE__ */ g.jsx("div", { className: "rec-text", children: _.recommendation[ie] || ie }),
          /* @__PURE__ */ g.jsx("div", { className: "rec-hint", children: _.recHint[ie] || "" })
        ] })
      ] }),
      /* @__PURE__ */ g.jsxs("div", { className: "stats", children: [
        /* @__PURE__ */ g.jsxs("div", { className: "stat", children: [
          /* @__PURE__ */ g.jsxs("div", { className: "stat-label", children: [
            /* @__PURE__ */ g.jsx("ha-icon", { icon: "mdi:thermometer-high", style: { fontSize: ".8rem" } }),
            _.peak
          ] }),
          /* @__PURE__ */ g.jsxs("div", { className: "stat-value", children: [
            Je.format(Ee),
            " °C"
          ] })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "stat", children: [
          /* @__PURE__ */ g.jsxs("div", { className: "stat-label", children: [
            /* @__PURE__ */ g.jsx("ha-icon", { icon: "mdi:timer-outline", style: { fontSize: ".8rem" } }),
            _.burnTime
          ] }),
          /* @__PURE__ */ g.jsx("div", { className: "stat-value", children: ud(Ae) })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "stat", children: [
          /* @__PURE__ */ g.jsxs("div", { className: "stat-label", children: [
            /* @__PURE__ */ g.jsx("ha-icon", { icon: ue ? "mdi:alert-octagon" : "mdi:fire", style: { fontSize: ".8rem" } }),
            _.status
          ] }),
          /* @__PURE__ */ g.jsx("div", { className: "stat-value", children: ue ? /* @__PURE__ */ g.jsx("span", { style: { color: "var(--kfw-red)" }, children: _.overtemp }) : se ? /* @__PURE__ */ g.jsx("span", { style: { color: "var(--kfw-green)" }, children: _.active }) : /* @__PURE__ */ g.jsx("span", { children: _.inactive }) })
        ] })
      ] }),
      Q && /* @__PURE__ */ g.jsx(vd, { hass: h, entity: N.temperature, hours: W, thresholds: G, max: U, lang: C }),
      M && N.stove_fan && /* @__PURE__ */ g.jsx(gd, { hass: h, fanEntity: N.stove_fan, lang: C, tick: Le }),
      /* @__PURE__ */ g.jsx("div", { className: "footer-note", children: "KaminOfenWaechter" })
    ] })
  ] });
}
const Ya = {
  cold: 100,
  refuel: 150,
  optimal_low: 180,
  optimal_high: 350,
  warn: 450
}, wd = {
  de: {
    temperature: "Rauchgas-Temperatursensor",
    phase: "Phasen-Sensor",
    recommendation: "Empfehlungs-Sensor",
    burn_duration: "Abbranddauer-Sensor",
    peak_temperature: "Spitzentemperatur-Sensor",
    rate_of_change: "Temperaturänderungs-Sensor",
    burn_active: "Abbrand-aktiv-Binärsensor",
    overtemperature: "Übertemperatur-Binärsensor",
    stove_fan: "Ofenventilator (fan.*)",
    gaugeMax: "Skalenende des Gauges (°C)",
    hours: "Verlauf (Stunden)",
    showHistory: "Verlaufsdiagramm anzeigen",
    showFan: "Ventilator-Steuerung anzeigen",
    auto: "Entitäten automatisch erkennen",
    entities: "Entitäten",
    thresholds: "Schwellwerte (°C)"
  },
  en: {
    temperature: "Flue gas temperature sensor",
    phase: "Phase sensor",
    recommendation: "Recommendation sensor",
    burn_duration: "Burn duration sensor",
    peak_temperature: "Peak temperature sensor",
    rate_of_change: "Rate-of-change sensor",
    burn_active: "Burn active binary sensor",
    overtemperature: "Overtemperature binary sensor",
    stove_fan: "Stove fan (fan.*)",
    gaugeMax: "Gauge maximum (°C)",
    hours: "History (hours)",
    showHistory: "Show history chart",
    showFan: "Show fan control",
    auto: "Discover entities automatically",
    entities: "Entities",
    thresholds: "Thresholds (°C)"
  }
};
function Bi(h, v, f = []) {
  const C = Se.useRef(null), _ = Se.useRef(v);
  return _.current = v, Se.useEffect(() => {
    const B = C.current;
    if (!B) return;
    const A = (N) => _.current(N);
    return B.addEventListener(h, A), () => B.removeEventListener(h, A);
  }, [h, ...f]), C;
}
function kd({ hass: h, value: v, label: f, onChange: C }) {
  const _ = Bi("value-changed", (B) => C(B.detail.value));
  return Se.useEffect(() => {
    _.current && (_.current.hass = h, _.current.value = v || "");
  }), /* @__PURE__ */ g.jsx("ha-entity-picker", { ref: _, label: f, "allow-custom-entity": !0 });
}
function Ii({ checked: h, label: v, onChange: f }) {
  const C = Bi("change", (_) => f(_.target.checked));
  return Se.useEffect(() => {
    C.current && (C.current.checked = !!h);
  }), /* @__PURE__ */ g.jsxs("label", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", cursor: "pointer" }, children: [
    /* @__PURE__ */ g.jsx("ha-switch", { ref: C }),
    v
  ] });
}
function Ai({ label: h, value: v, onCommit: f }) {
  const C = Bi("value-changed", (_) => {
    const B = _.detail?.value ?? _.target?.value, A = parseFloat(B);
    f(Number.isFinite(A) ? A : void 0);
  });
  return Se.useEffect(() => {
    C.current && (C.current.value = v == null ? "" : String(v));
  }, [v]), /* @__PURE__ */ g.jsx("ha-textfield", { ref: C, label: h, type: "number" });
}
function xd({ hass: h, config: v, onChange: f }) {
  const C = (h?.language || "de").toLowerCase().startsWith("de"), _ = wd[C ? "de" : "en"], B = Nr(h?.language), A = Ja(h || {}, v || {}), N = !!v.entities, R = N ? { ...$i(), ...v.entities || {} } : A, G = { ...Ya, ...v.thresholds || {} }, U = (M) => f({ ...v || {}, ...M }), W = (M, K) => {
    const H = { ...v.entities || $i() };
    K ? H[M] = K : delete H[M], U({ entities: H });
  }, Q = (M, K) => {
    const H = Number(K);
    Number.isFinite(H) && U({ thresholds: { ...G, [M]: H } });
  };
  return /* @__PURE__ */ g.jsxs("div", { className: "kfw-editor", children: [
    /* @__PURE__ */ g.jsx("style", { children: `
        .kfw-editor ha-entity-picker,
        .kfw-editor ha-textfield { display: block; width: 100%; margin-bottom: 8px; }
        .kfw-editor h4 { margin: 14px 0 6px; font-size: 0.8rem; opacity: 0.8; }
      ` }),
    /* @__PURE__ */ g.jsx(
      Ii,
      {
        checked: !N,
        label: _.auto,
        onChange: (M) => {
          U(M ? { entities: void 0 } : { entities: { ...A } });
        }
      }
    ),
    /* @__PURE__ */ g.jsx("h4", { children: _.entities }),
    Object.keys(_r).map((M) => /* @__PURE__ */ g.jsx(
      kd,
      {
        hass: h,
        value: R[M],
        label: _[M],
        onChange: (K) => W(M, K)
      },
      M
    )),
    /* @__PURE__ */ g.jsx("h4", { children: _.thresholds }),
    /* @__PURE__ */ g.jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px" }, children: Object.keys(Ya).map((M) => /* @__PURE__ */ g.jsx(
      Ai,
      {
        label: M,
        value: G[M],
        onCommit: (K) => Q(M, K)
      },
      M
    )) }),
    /* @__PURE__ */ g.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, margin: "12px 0" }, children: [
      /* @__PURE__ */ g.jsx(
        Ai,
        {
          label: _.gaugeMax,
          value: v.gauge_max ?? 600,
          onCommit: (M) => U({ gauge_max: Number.isFinite(M) ? M : void 0 })
        }
      ),
      /* @__PURE__ */ g.jsx(
        Ai,
        {
          label: _.hours,
          value: v.hours_to_show ?? 12,
          onCommit: (M) => U({ hours_to_show: Number.isFinite(M) ? M : void 0 })
        }
      )
    ] }),
    /* @__PURE__ */ g.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
      /* @__PURE__ */ g.jsx(
        Ii,
        {
          checked: v.show_history !== !1,
          label: _.showHistory,
          onChange: (M) => U({ show_history: M })
        }
      ),
      /* @__PURE__ */ g.jsx(
        Ii,
        {
          checked: v.show_fan !== !1,
          label: _.showFan,
          onChange: (M) => U({ show_fan: M })
        }
      )
    ] }),
    !A.temperature && /* @__PURE__ */ g.jsxs("div", { style: { marginTop: 12, fontSize: "0.8rem", color: "var(--warning-color, #b58b00)" }, children: [
      /* @__PURE__ */ g.jsx("ha-icon", { icon: "mdi:alert-circle-outline", style: { verticalAlign: "-3px" } }),
      " ",
      B.noEntry
    ] })
  ] });
}
const Sd = `
:host {
  display: block;
  --kfw-card-bg: var(--card-background-color, #fff);
  --kfw-text: var(--primary-text-color, #212121);
  --kfw-text-dim: var(--secondary-text-color, #727272);
  --kfw-divider: var(--divider-color, rgba(0,0,0,.12));
  --kfw-accent: var(--accent-color, #ff9800);
  --kfw-state-ok: var(--state-icon-active-color, #43a047);
  --kfw-fire: #ff7043;
  --kfw-cold: var(--kfw-text-dim, #727272);
  --kfw-amber: #ffb300;
  --kfw-green: #43a047;
  --kfw-orange: #fb8c00;
  --kfw-red: #e53935;
  --kfw-blue: #1e88e5;
}
ha-card {
  padding: 14px 16px 12px;
  background: var(--kfw-card-bg);
  color: var(--kfw-text);
  transition: box-shadow .3s ease;
}
ha-card.alert {
  box-shadow: 0 0 0 2px var(--kfw-red), 0 4px 16px rgba(229,57,53,.25);
}
.header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}
.header .fire-icon {
  color: var(--kfw-fire);
  display: flex;
}
.header .fire-icon.pulse ha-icon {
  animation: kfw-pulse 1.6s ease-in-out infinite;
}
@keyframes kfw-pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.15); opacity: .85; }
}
.header .name {
  font-weight: 600;
  font-size: 1.05rem;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.phase-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .78rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 14px;
  white-space: nowrap;
}
.phase-chip .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}
.phase-idle { color: var(--kfw-text-dim); background: color-mix(in srgb, var(--kfw-text-dim) 12%, transparent); }
.phase-ignition { color: var(--kfw-amber); background: color-mix(in srgb, var(--kfw-amber) 14%, transparent); }
.phase-main { color: var(--kfw-green); background: color-mix(in srgb, var(--kfw-green) 14%, transparent); }
.phase-burnout { color: var(--kfw-orange); background: color-mix(in srgb, var(--kfw-orange) 14%, transparent); }

.gauge-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 2px;
}
.gauge-svg { width: 100%; max-width: 320px; }
.gauge-needle { transition: transform .9s cubic-bezier(.4,.0,.2,1); }
.gauge-needle-fast { transition: transform .2s ease-out; }
.gauge-center-temp {
  font-size: 2.1rem;
  font-weight: 700;
  fill: var(--kfw-text);
  letter-spacing: -.02em;
}
.gauge-center-unit {
  font-size: .8rem;
  font-weight: 500;
  fill: var(--kfw-text-dim);
}
.gauge-center-label {
  font-size: .68rem;
  fill: var(--kfw-text-dim);
  text-transform: uppercase;
  letter-spacing: .08em;
}
.rate-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: .85rem;
  color: var(--kfw-text-dim);
  margin-top: -6px;
  margin-bottom: 6px;
}
.rate-row .rate-value { font-weight: 600; }
.rate-up { color: var(--kfw-green); }
.rate-down { color: var(--kfw-blue); }

.recommendation {
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 12px;
  padding: 10px 14px;
  margin: 6px 0 10px;
  border-left: 4px solid var(--kfw-accent);
}
.recommendation .rec-text { font-weight: 600; font-size: .92rem; }
.recommendation .rec-hint { font-size: .78rem; color: var(--kfw-text-dim); }
.rec-air_open { border-left-color: var(--kfw-blue); }
.rec-hold { border-left-color: var(--kfw-green); }
.rec-reduce_air { border-left-color: var(--kfw-orange); }
.rec-add_fuel { border-left-color: var(--kfw-amber); }
.rec-let_burn_out { border-left-color: var(--kfw-text-dim); }
.rec-wait { border-left-color: var(--kfw-divider); }

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 10px;
}
.stat {
  background: color-mix(in srgb, var(--kfw-text) 5%, transparent);
  border-radius: 10px;
  padding: 8px 10px;
  min-width: 0;
}
.stat .stat-label {
  font-size: .68rem;
  text-transform: uppercase;
  letter-spacing: .06em;
  color: var(--kfw-text-dim);
  display: flex;
  align-items: center;
  gap: 4px;
}
.stat .stat-value {
  font-size: 1.05rem;
  font-weight: 600;
  margin-top: 2px;
  white-space: nowrap;
}
.stat .stat-value ha-icon { font-size: .85rem; vertical-align: middle; }

.history-block { margin: 4px 0 8px; }
.block-title {
  font-size: .72rem;
  text-transform: uppercase;
  letter-spacing: .06em;
  color: var(--kfw-text-dim);
  margin-bottom: 4px;
}
.history-svg { width: 100%; height: 72px; display: block; border-radius: 8px; }

.fan-block {
  border-top: 1px solid var(--kfw-divider);
  padding-top: 10px;
  margin-top: 2px;
}
.fan-row {
  display: flex;
  align-items: center;
  gap: 14px;
}
.fan-ring { position: relative; width: 84px; height: 84px; flex-shrink: 0; }
.fan-ring svg { transform: rotate(-90deg); }
.fan-ring .fan-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.fan-ring .fan-pct { font-size: 1.1rem; font-weight: 700; }
.fan-ring .fan-reason {
  font-size: .58rem;
  color: var(--kfw-text-dim);
  width: 70px;
  text-align: center;
  line-height: 1.15;
  margin-top: 1px;
}
.fan-ring ha-icon {
  animation: kfw-spin 2.4s linear infinite;
}
@keyframes kfw-spin { to { transform: rotate(360deg); } }
.fan-controls { flex: 1; display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.fan-presets { display: flex; gap: 8px; }
.fan-btn {
  flex: 1;
  border: 1px solid var(--kfw-divider);
  background: transparent;
  color: var(--kfw-text);
  border-radius: 10px;
  padding: 7px 0;
  font-size: .82rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: background .15s ease, border-color .15s ease;
}
.fan-btn:hover { background: color-mix(in srgb, var(--kfw-text) 8%, transparent); }
.fan-btn.active {
  border-color: var(--kfw-accent);
  background: color-mix(in srgb, var(--kfw-accent) 16%, transparent);
}
.fan-meta {
  font-size: .74rem;
  color: var(--kfw-text-dim);
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.fan-meta ha-icon {
  --mdc-icon-size: 14px;
  font-size: 14px;
  flex-shrink: 0;
}
.error-banner {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--kfw-red);
  font-size: .85rem;
  padding: 8px 0;
}
.footer-note {
  font-size: .66rem;
  color: var(--kfw-text-dim);
  text-align: right;
  margin-top: 4px;
}
`, Cr = "kaminofenwaechter-card", Ui = `${Cr}-editor`;
window.customCards = window.customCards || [];
window.customCards.some((h) => h.type === Cr) || window.customCards.push({
  type: Cr,
  name: "KaminOfenWaechter",
  description: "Kaminofen-Monitor: Rauchgastemperatur-Gauge, Abbrandphase, Empfehlung, Verlauf und Ventilator-Steuerung",
  preview: !0
});
function qa(h, v) {
  let f = !1, C = null;
  return h._cancelRender = () => {
    C !== null && (cancelAnimationFrame(C), C = null), f = !1;
  }, () => {
    f || !h._reactRoot || (f = !0, C = requestAnimationFrame(() => {
      C = null, f = !1, v();
    }));
  };
}
class Wi extends HTMLElement {
  constructor() {
    super(), this._hass = null, this._config = {}, this._reactRoot = null, this._renderScheduled = qa(
      this,
      () => this._reactRoot?.render(
        Xa.createElement(yd, {
          hass: this._hass,
          config: this._config,
          key: this._config?.entities ? "manual" : "auto"
        })
      )
    );
  }
  set hass(v) {
    this._hass = v, this._renderScheduled();
  }
  get hass() {
    return this._hass;
  }
  setConfig(v) {
    this._config = typeof v == "string" ? JSON.parse(v) : v || {}, this._mount(), this._renderScheduled();
  }
  connectedCallback() {
    this._mount(), this._renderScheduled();
  }
  disconnectedCallback() {
    this._cancelRender?.();
  }
  _mount() {
    if (this._reactRoot) return;
    this.attachShadow({ mode: "open" });
    const v = document.createElement("style");
    v.textContent = Sd, this.shadowRoot.appendChild(v);
    const f = document.createElement("div");
    this.shadowRoot.appendChild(f), this._reactRoot = Za.createRoot(f);
  }
  getCardSize() {
    return 8;
  }
  // Sowohl statisch als auch am Objekt: je nach HA-Version fragt der
  // Sections-Editor die Klassen- oder Objektmethode ab.
  static getGridOptions() {
    return { columns: 6, min_columns: 3, rows: 9, min_rows: 6 };
  }
  getGridOptions() {
    return Wi.getGridOptions();
  }
  static getConfigElement() {
    return document.createElement(Ui);
  }
  static getStubConfig(v) {
    const f = {};
    for (const [, C] of Object.entries(v?.entities || {}))
      if (C?.platform === "flueguard" && C.translation_key === "temperature") {
        f.entity = Object.keys(v.entities).find(
          (_) => v.entities[_] === C
        );
        break;
      }
    return f.entity ? { entity: f.entity } : {};
  }
}
class _d extends HTMLElement {
  constructor() {
    super(), this._hass = null, this._config = {}, this._reactRoot = null, this._renderScheduled = qa(
      this,
      () => this._reactRoot?.render(
        Xa.createElement(xd, {
          hass: this._hass,
          config: this._config,
          onChange: (v) => {
            const f = JSON.parse(JSON.stringify(v, (C, _) => _ === void 0 ? void 0 : _));
            this._config = f, this.dispatchEvent(
              new CustomEvent("config-changed", {
                detail: { config: f },
                bubbles: !0,
                composed: !0
              })
            );
          }
        })
      )
    );
  }
  set hass(v) {
    this._hass = v, this._renderScheduled();
  }
  setConfig(v) {
    this._config = v || {}, this._mount(), this._renderScheduled();
  }
  disconnectedCallback() {
    this._cancelRender?.();
  }
  _mount() {
    if (this._reactRoot) return;
    this.attachShadow({ mode: "open" });
    const v = document.createElement("div");
    this.shadowRoot.appendChild(v), this._reactRoot = Za.createRoot(v);
  }
}
customElements.get(Cr) || customElements.define(Cr, Wi);
customElements.get(Ui) || customElements.define(Ui, _d);
