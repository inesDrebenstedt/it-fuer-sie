(function () {
	'use strict';

	function getDefaultExportFromCjs (x) {
		return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
	}

	var react = {exports: {}};

	var react_production = {};

	/**
	 * @license React
	 * react.production.js
	 *
	 * Copyright (c) Meta Platforms, Inc. and affiliates.
	 *
	 * This source code is licensed under the MIT license found in the
	 * LICENSE file in the root directory of this source tree.
	 */

	var hasRequiredReact_production;

	function requireReact_production () {
		if (hasRequiredReact_production) return react_production;
		hasRequiredReact_production = 1;
		var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
		  REACT_PORTAL_TYPE = Symbol.for("react.portal"),
		  REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"),
		  REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"),
		  REACT_PROFILER_TYPE = Symbol.for("react.profiler"),
		  REACT_CONSUMER_TYPE = Symbol.for("react.consumer"),
		  REACT_CONTEXT_TYPE = Symbol.for("react.context"),
		  REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"),
		  REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"),
		  REACT_MEMO_TYPE = Symbol.for("react.memo"),
		  REACT_LAZY_TYPE = Symbol.for("react.lazy"),
		  REACT_ACTIVITY_TYPE = Symbol.for("react.activity"),
		  MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
		function getIteratorFn(maybeIterable) {
		  if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		  maybeIterable =
		    (MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL]) ||
		    maybeIterable["@@iterator"];
		  return "function" === typeof maybeIterable ? maybeIterable : null;
		}
		var ReactNoopUpdateQueue = {
		    isMounted: function () {
		      return !1;
		    },
		    enqueueForceUpdate: function () {},
		    enqueueReplaceState: function () {},
		    enqueueSetState: function () {}
		  },
		  assign = Object.assign,
		  emptyObject = {};
		function Component(props, context, updater) {
		  this.props = props;
		  this.context = context;
		  this.refs = emptyObject;
		  this.updater = updater || ReactNoopUpdateQueue;
		}
		Component.prototype.isReactComponent = {};
		Component.prototype.setState = function (partialState, callback) {
		  if (
		    "object" !== typeof partialState &&
		    "function" !== typeof partialState &&
		    null != partialState
		  )
		    throw Error(
		      "takes an object of state variables to update or a function which returns an object of state variables."
		    );
		  this.updater.enqueueSetState(this, partialState, callback, "setState");
		};
		Component.prototype.forceUpdate = function (callback) {
		  this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
		};
		function ComponentDummy() {}
		ComponentDummy.prototype = Component.prototype;
		function PureComponent(props, context, updater) {
		  this.props = props;
		  this.context = context;
		  this.refs = emptyObject;
		  this.updater = updater || ReactNoopUpdateQueue;
		}
		var pureComponentPrototype = (PureComponent.prototype = new ComponentDummy());
		pureComponentPrototype.constructor = PureComponent;
		assign(pureComponentPrototype, Component.prototype);
		pureComponentPrototype.isPureReactComponent = !0;
		var isArrayImpl = Array.isArray;
		function noop() {}
		var ReactSharedInternals = { H: null, A: null, T: null, S: null },
		  hasOwnProperty = Object.prototype.hasOwnProperty;
		function ReactElement(type, key, props) {
		  var refProp = props.ref;
		  return {
		    $$typeof: REACT_ELEMENT_TYPE,
		    type: type,
		    key: key,
		    ref: void 0 !== refProp ? refProp : null,
		    props: props
		  };
		}
		function cloneAndReplaceKey(oldElement, newKey) {
		  return ReactElement(oldElement.type, newKey, oldElement.props);
		}
		function isValidElement(object) {
		  return (
		    "object" === typeof object &&
		    null !== object &&
		    object.$$typeof === REACT_ELEMENT_TYPE
		  );
		}
		function escape(key) {
		  var escaperLookup = { "=": "=0", ":": "=2" };
		  return (
		    "$" +
		    key.replace(/[=:]/g, function (match) {
		      return escaperLookup[match];
		    })
		  );
		}
		var userProvidedKeyEscapeRegex = /\/+/g;
		function getElementKey(element, index) {
		  return "object" === typeof element && null !== element && null != element.key
		    ? escape("" + element.key)
		    : index.toString(36);
		}
		function resolveThenable(thenable) {
		  switch (thenable.status) {
		    case "fulfilled":
		      return thenable.value;
		    case "rejected":
		      throw thenable.reason;
		    default:
		      switch (
		        ("string" === typeof thenable.status
		          ? thenable.then(noop, noop)
		          : ((thenable.status = "pending"),
		            thenable.then(
		              function (fulfilledValue) {
		                "pending" === thenable.status &&
		                  ((thenable.status = "fulfilled"),
		                  (thenable.value = fulfilledValue));
		              },
		              function (error) {
		                "pending" === thenable.status &&
		                  ((thenable.status = "rejected"), (thenable.reason = error));
		              }
		            )),
		        thenable.status)
		      ) {
		        case "fulfilled":
		          return thenable.value;
		        case "rejected":
		          throw thenable.reason;
		      }
		  }
		  throw thenable;
		}
		function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		  var type = typeof children;
		  if ("undefined" === type || "boolean" === type) children = null;
		  var invokeCallback = !1;
		  if (null === children) invokeCallback = !0;
		  else
		    switch (type) {
		      case "bigint":
		      case "string":
		      case "number":
		        invokeCallback = !0;
		        break;
		      case "object":
		        switch (children.$$typeof) {
		          case REACT_ELEMENT_TYPE:
		          case REACT_PORTAL_TYPE:
		            invokeCallback = !0;
		            break;
		          case REACT_LAZY_TYPE:
		            return (
		              (invokeCallback = children._init),
		              mapIntoArray(
		                invokeCallback(children._payload),
		                array,
		                escapedPrefix,
		                nameSoFar,
		                callback
		              )
		            );
		        }
		    }
		  if (invokeCallback)
		    return (
		      (callback = callback(children)),
		      (invokeCallback =
		        "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar),
		      isArrayImpl(callback)
		        ? ((escapedPrefix = ""),
		          null != invokeCallback &&
		            (escapedPrefix =
		              invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"),
		          mapIntoArray(callback, array, escapedPrefix, "", function (c) {
		            return c;
		          }))
		        : null != callback &&
		          (isValidElement(callback) &&
		            (callback = cloneAndReplaceKey(
		              callback,
		              escapedPrefix +
		                (null == callback.key ||
		                (children && children.key === callback.key)
		                  ? ""
		                  : ("" + callback.key).replace(
		                      userProvidedKeyEscapeRegex,
		                      "$&/"
		                    ) + "/") +
		                invokeCallback
		            )),
		          array.push(callback)),
		      1
		    );
		  invokeCallback = 0;
		  var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		  if (isArrayImpl(children))
		    for (var i = 0; i < children.length; i++)
		      (nameSoFar = children[i]),
		        (type = nextNamePrefix + getElementKey(nameSoFar, i)),
		        (invokeCallback += mapIntoArray(
		          nameSoFar,
		          array,
		          escapedPrefix,
		          type,
		          callback
		        ));
		  else if (((i = getIteratorFn(children)), "function" === typeof i))
		    for (
		      children = i.call(children), i = 0;
		      !(nameSoFar = children.next()).done;

		    )
		      (nameSoFar = nameSoFar.value),
		        (type = nextNamePrefix + getElementKey(nameSoFar, i++)),
		        (invokeCallback += mapIntoArray(
		          nameSoFar,
		          array,
		          escapedPrefix,
		          type,
		          callback
		        ));
		  else if ("object" === type) {
		    if ("function" === typeof children.then)
		      return mapIntoArray(
		        resolveThenable(children),
		        array,
		        escapedPrefix,
		        nameSoFar,
		        callback
		      );
		    array = String(children);
		    throw Error(
		      "Objects are not valid as a React child (found: " +
		        ("[object Object]" === array
		          ? "object with keys {" + Object.keys(children).join(", ") + "}"
		          : array) +
		        "). If you meant to render a collection of children, use an array instead."
		    );
		  }
		  return invokeCallback;
		}
		function mapChildren(children, func, context) {
		  if (null == children) return children;
		  var result = [],
		    count = 0;
		  mapIntoArray(children, result, "", "", function (child) {
		    return func.call(context, child, count++);
		  });
		  return result;
		}
		function lazyInitializer(payload) {
		  if (-1 === payload._status) {
		    var ctor = payload._result;
		    ctor = ctor();
		    ctor.then(
		      function (moduleObject) {
		        if (0 === payload._status || -1 === payload._status)
		          (payload._status = 1), (payload._result = moduleObject);
		      },
		      function (error) {
		        if (0 === payload._status || -1 === payload._status)
		          (payload._status = 2), (payload._result = error);
		      }
		    );
		    -1 === payload._status && ((payload._status = 0), (payload._result = ctor));
		  }
		  if (1 === payload._status) return payload._result.default;
		  throw payload._result;
		}
		var reportGlobalError =
		    "function" === typeof reportError
		      ? reportError
		      : function (error) {
		          if (
		            "object" === typeof window &&
		            "function" === typeof window.ErrorEvent
		          ) {
		            var event = new window.ErrorEvent("error", {
		              bubbles: !0,
		              cancelable: !0,
		              message:
		                "object" === typeof error &&
		                null !== error &&
		                "string" === typeof error.message
		                  ? String(error.message)
		                  : String(error),
		              error: error
		            });
		            if (!window.dispatchEvent(event)) return;
		          } else if (
		            "object" === typeof process &&
		            "function" === typeof process.emit
		          ) {
		            process.emit("uncaughtException", error);
		            return;
		          }
		          console.error(error);
		        },
		  Children = {
		    map: mapChildren,
		    forEach: function (children, forEachFunc, forEachContext) {
		      mapChildren(
		        children,
		        function () {
		          forEachFunc.apply(this, arguments);
		        },
		        forEachContext
		      );
		    },
		    count: function (children) {
		      var n = 0;
		      mapChildren(children, function () {
		        n++;
		      });
		      return n;
		    },
		    toArray: function (children) {
		      return (
		        mapChildren(children, function (child) {
		          return child;
		        }) || []
		      );
		    },
		    only: function (children) {
		      if (!isValidElement(children))
		        throw Error(
		          "React.Children.only expected to receive a single React element child."
		        );
		      return children;
		    }
		  };
		react_production.Activity = REACT_ACTIVITY_TYPE;
		react_production.Children = Children;
		react_production.Component = Component;
		react_production.Fragment = REACT_FRAGMENT_TYPE;
		react_production.Profiler = REACT_PROFILER_TYPE;
		react_production.PureComponent = PureComponent;
		react_production.StrictMode = REACT_STRICT_MODE_TYPE;
		react_production.Suspense = REACT_SUSPENSE_TYPE;
		react_production.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
		  ReactSharedInternals;
		react_production.__COMPILER_RUNTIME = {
		  __proto__: null,
		  c: function (size) {
		    return ReactSharedInternals.H.useMemoCache(size);
		  }
		};
		react_production.cache = function (fn) {
		  return function () {
		    return fn.apply(null, arguments);
		  };
		};
		react_production.cacheSignal = function () {
		  return null;
		};
		react_production.cloneElement = function (element, config, children) {
		  if (null === element || void 0 === element)
		    throw Error(
		      "The argument must be a React element, but you passed " + element + "."
		    );
		  var props = assign({}, element.props),
		    key = element.key;
		  if (null != config)
		    for (propName in (void 0 !== config.key && (key = "" + config.key), config))
		      !hasOwnProperty.call(config, propName) ||
		        "key" === propName ||
		        "__self" === propName ||
		        "__source" === propName ||
		        ("ref" === propName && void 0 === config.ref) ||
		        (props[propName] = config[propName]);
		  var propName = arguments.length - 2;
		  if (1 === propName) props.children = children;
		  else if (1 < propName) {
		    for (var childArray = Array(propName), i = 0; i < propName; i++)
		      childArray[i] = arguments[i + 2];
		    props.children = childArray;
		  }
		  return ReactElement(element.type, key, props);
		};
		react_production.createContext = function (defaultValue) {
		  defaultValue = {
		    $$typeof: REACT_CONTEXT_TYPE,
		    _currentValue: defaultValue,
		    _currentValue2: defaultValue,
		    _threadCount: 0,
		    Provider: null,
		    Consumer: null
		  };
		  defaultValue.Provider = defaultValue;
		  defaultValue.Consumer = {
		    $$typeof: REACT_CONSUMER_TYPE,
		    _context: defaultValue
		  };
		  return defaultValue;
		};
		react_production.createElement = function (type, config, children) {
		  var propName,
		    props = {},
		    key = null;
		  if (null != config)
		    for (propName in (void 0 !== config.key && (key = "" + config.key), config))
		      hasOwnProperty.call(config, propName) &&
		        "key" !== propName &&
		        "__self" !== propName &&
		        "__source" !== propName &&
		        (props[propName] = config[propName]);
		  var childrenLength = arguments.length - 2;
		  if (1 === childrenLength) props.children = children;
		  else if (1 < childrenLength) {
		    for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
		      childArray[i] = arguments[i + 2];
		    props.children = childArray;
		  }
		  if (type && type.defaultProps)
		    for (propName in ((childrenLength = type.defaultProps), childrenLength))
		      void 0 === props[propName] &&
		        (props[propName] = childrenLength[propName]);
		  return ReactElement(type, key, props);
		};
		react_production.createRef = function () {
		  return { current: null };
		};
		react_production.forwardRef = function (render) {
		  return { $$typeof: REACT_FORWARD_REF_TYPE, render: render };
		};
		react_production.isValidElement = isValidElement;
		react_production.lazy = function (ctor) {
		  return {
		    $$typeof: REACT_LAZY_TYPE,
		    _payload: { _status: -1, _result: ctor },
		    _init: lazyInitializer
		  };
		};
		react_production.memo = function (type, compare) {
		  return {
		    $$typeof: REACT_MEMO_TYPE,
		    type: type,
		    compare: void 0 === compare ? null : compare
		  };
		};
		react_production.startTransition = function (scope) {
		  var prevTransition = ReactSharedInternals.T,
		    currentTransition = {};
		  ReactSharedInternals.T = currentTransition;
		  try {
		    var returnValue = scope(),
		      onStartTransitionFinish = ReactSharedInternals.S;
		    null !== onStartTransitionFinish &&
		      onStartTransitionFinish(currentTransition, returnValue);
		    "object" === typeof returnValue &&
		      null !== returnValue &&
		      "function" === typeof returnValue.then &&
		      returnValue.then(noop, reportGlobalError);
		  } catch (error) {
		    reportGlobalError(error);
		  } finally {
		    null !== prevTransition &&
		      null !== currentTransition.types &&
		      (prevTransition.types = currentTransition.types),
		      (ReactSharedInternals.T = prevTransition);
		  }
		};
		react_production.unstable_useCacheRefresh = function () {
		  return ReactSharedInternals.H.useCacheRefresh();
		};
		react_production.use = function (usable) {
		  return ReactSharedInternals.H.use(usable);
		};
		react_production.useActionState = function (action, initialState, permalink) {
		  return ReactSharedInternals.H.useActionState(action, initialState, permalink);
		};
		react_production.useCallback = function (callback, deps) {
		  return ReactSharedInternals.H.useCallback(callback, deps);
		};
		react_production.useContext = function (Context) {
		  return ReactSharedInternals.H.useContext(Context);
		};
		react_production.useDebugValue = function () {};
		react_production.useDeferredValue = function (value, initialValue) {
		  return ReactSharedInternals.H.useDeferredValue(value, initialValue);
		};
		react_production.useEffect = function (create, deps) {
		  return ReactSharedInternals.H.useEffect(create, deps);
		};
		react_production.useEffectEvent = function (callback) {
		  return ReactSharedInternals.H.useEffectEvent(callback);
		};
		react_production.useId = function () {
		  return ReactSharedInternals.H.useId();
		};
		react_production.useImperativeHandle = function (ref, create, deps) {
		  return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
		};
		react_production.useInsertionEffect = function (create, deps) {
		  return ReactSharedInternals.H.useInsertionEffect(create, deps);
		};
		react_production.useLayoutEffect = function (create, deps) {
		  return ReactSharedInternals.H.useLayoutEffect(create, deps);
		};
		react_production.useMemo = function (create, deps) {
		  return ReactSharedInternals.H.useMemo(create, deps);
		};
		react_production.useOptimistic = function (passthrough, reducer) {
		  return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
		};
		react_production.useReducer = function (reducer, initialArg, init) {
		  return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
		};
		react_production.useRef = function (initialValue) {
		  return ReactSharedInternals.H.useRef(initialValue);
		};
		react_production.useState = function (initialState) {
		  return ReactSharedInternals.H.useState(initialState);
		};
		react_production.useSyncExternalStore = function (
		  subscribe,
		  getSnapshot,
		  getServerSnapshot
		) {
		  return ReactSharedInternals.H.useSyncExternalStore(
		    subscribe,
		    getSnapshot,
		    getServerSnapshot
		  );
		};
		react_production.useTransition = function () {
		  return ReactSharedInternals.H.useTransition();
		};
		react_production.version = "19.2.4";
		return react_production;
	}

	var react_development = {exports: {}};

	/**
	 * @license React
	 * react.development.js
	 *
	 * Copyright (c) Meta Platforms, Inc. and affiliates.
	 *
	 * This source code is licensed under the MIT license found in the
	 * LICENSE file in the root directory of this source tree.
	 */
	react_development.exports;

	var hasRequiredReact_development;

	function requireReact_development () {
		if (hasRequiredReact_development) return react_development.exports;
		hasRequiredReact_development = 1;
		(function (module, exports) {
			"production" !== process.env.NODE_ENV &&
			  (function () {
			    function defineDeprecationWarning(methodName, info) {
			      Object.defineProperty(Component.prototype, methodName, {
			        get: function () {
			          console.warn(
			            "%s(...) is deprecated in plain JavaScript React classes. %s",
			            info[0],
			            info[1]
			          );
			        }
			      });
			    }
			    function getIteratorFn(maybeIterable) {
			      if (null === maybeIterable || "object" !== typeof maybeIterable)
			        return null;
			      maybeIterable =
			        (MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL]) ||
			        maybeIterable["@@iterator"];
			      return "function" === typeof maybeIterable ? maybeIterable : null;
			    }
			    function warnNoop(publicInstance, callerName) {
			      publicInstance =
			        ((publicInstance = publicInstance.constructor) &&
			          (publicInstance.displayName || publicInstance.name)) ||
			        "ReactClass";
			      var warningKey = publicInstance + "." + callerName;
			      didWarnStateUpdateForUnmountedComponent[warningKey] ||
			        (console.error(
			          "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
			          callerName,
			          publicInstance
			        ),
			        (didWarnStateUpdateForUnmountedComponent[warningKey] = !0));
			    }
			    function Component(props, context, updater) {
			      this.props = props;
			      this.context = context;
			      this.refs = emptyObject;
			      this.updater = updater || ReactNoopUpdateQueue;
			    }
			    function ComponentDummy() {}
			    function PureComponent(props, context, updater) {
			      this.props = props;
			      this.context = context;
			      this.refs = emptyObject;
			      this.updater = updater || ReactNoopUpdateQueue;
			    }
			    function noop() {}
			    function testStringCoercion(value) {
			      return "" + value;
			    }
			    function checkKeyStringCoercion(value) {
			      try {
			        testStringCoercion(value);
			        var JSCompiler_inline_result = !1;
			      } catch (e) {
			        JSCompiler_inline_result = !0;
			      }
			      if (JSCompiler_inline_result) {
			        JSCompiler_inline_result = console;
			        var JSCompiler_temp_const = JSCompiler_inline_result.error;
			        var JSCompiler_inline_result$jscomp$0 =
			          ("function" === typeof Symbol &&
			            Symbol.toStringTag &&
			            value[Symbol.toStringTag]) ||
			          value.constructor.name ||
			          "Object";
			        JSCompiler_temp_const.call(
			          JSCompiler_inline_result,
			          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
			          JSCompiler_inline_result$jscomp$0
			        );
			        return testStringCoercion(value);
			      }
			    }
			    function getComponentNameFromType(type) {
			      if (null == type) return null;
			      if ("function" === typeof type)
			        return type.$$typeof === REACT_CLIENT_REFERENCE
			          ? null
			          : type.displayName || type.name || null;
			      if ("string" === typeof type) return type;
			      switch (type) {
			        case REACT_FRAGMENT_TYPE:
			          return "Fragment";
			        case REACT_PROFILER_TYPE:
			          return "Profiler";
			        case REACT_STRICT_MODE_TYPE:
			          return "StrictMode";
			        case REACT_SUSPENSE_TYPE:
			          return "Suspense";
			        case REACT_SUSPENSE_LIST_TYPE:
			          return "SuspenseList";
			        case REACT_ACTIVITY_TYPE:
			          return "Activity";
			      }
			      if ("object" === typeof type)
			        switch (
			          ("number" === typeof type.tag &&
			            console.error(
			              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
			            ),
			          type.$$typeof)
			        ) {
			          case REACT_PORTAL_TYPE:
			            return "Portal";
			          case REACT_CONTEXT_TYPE:
			            return type.displayName || "Context";
			          case REACT_CONSUMER_TYPE:
			            return (type._context.displayName || "Context") + ".Consumer";
			          case REACT_FORWARD_REF_TYPE:
			            var innerType = type.render;
			            type = type.displayName;
			            type ||
			              ((type = innerType.displayName || innerType.name || ""),
			              (type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef"));
			            return type;
			          case REACT_MEMO_TYPE:
			            return (
			              (innerType = type.displayName || null),
			              null !== innerType
			                ? innerType
			                : getComponentNameFromType(type.type) || "Memo"
			            );
			          case REACT_LAZY_TYPE:
			            innerType = type._payload;
			            type = type._init;
			            try {
			              return getComponentNameFromType(type(innerType));
			            } catch (x) {}
			        }
			      return null;
			    }
			    function getTaskName(type) {
			      if (type === REACT_FRAGMENT_TYPE) return "<>";
			      if (
			        "object" === typeof type &&
			        null !== type &&
			        type.$$typeof === REACT_LAZY_TYPE
			      )
			        return "<...>";
			      try {
			        var name = getComponentNameFromType(type);
			        return name ? "<" + name + ">" : "<...>";
			      } catch (x) {
			        return "<...>";
			      }
			    }
			    function getOwner() {
			      var dispatcher = ReactSharedInternals.A;
			      return null === dispatcher ? null : dispatcher.getOwner();
			    }
			    function UnknownOwner() {
			      return Error("react-stack-top-frame");
			    }
			    function hasValidKey(config) {
			      if (hasOwnProperty.call(config, "key")) {
			        var getter = Object.getOwnPropertyDescriptor(config, "key").get;
			        if (getter && getter.isReactWarning) return !1;
			      }
			      return void 0 !== config.key;
			    }
			    function defineKeyPropWarningGetter(props, displayName) {
			      function warnAboutAccessingKey() {
			        specialPropKeyWarningShown ||
			          ((specialPropKeyWarningShown = !0),
			          console.error(
			            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
			            displayName
			          ));
			      }
			      warnAboutAccessingKey.isReactWarning = !0;
			      Object.defineProperty(props, "key", {
			        get: warnAboutAccessingKey,
			        configurable: !0
			      });
			    }
			    function elementRefGetterWithDeprecationWarning() {
			      var componentName = getComponentNameFromType(this.type);
			      didWarnAboutElementRef[componentName] ||
			        ((didWarnAboutElementRef[componentName] = !0),
			        console.error(
			          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
			        ));
			      componentName = this.props.ref;
			      return void 0 !== componentName ? componentName : null;
			    }
			    function ReactElement(type, key, props, owner, debugStack, debugTask) {
			      var refProp = props.ref;
			      type = {
			        $$typeof: REACT_ELEMENT_TYPE,
			        type: type,
			        key: key,
			        props: props,
			        _owner: owner
			      };
			      null !== (void 0 !== refProp ? refProp : null)
			        ? Object.defineProperty(type, "ref", {
			            enumerable: !1,
			            get: elementRefGetterWithDeprecationWarning
			          })
			        : Object.defineProperty(type, "ref", { enumerable: !1, value: null });
			      type._store = {};
			      Object.defineProperty(type._store, "validated", {
			        configurable: !1,
			        enumerable: !1,
			        writable: !0,
			        value: 0
			      });
			      Object.defineProperty(type, "_debugInfo", {
			        configurable: !1,
			        enumerable: !1,
			        writable: !0,
			        value: null
			      });
			      Object.defineProperty(type, "_debugStack", {
			        configurable: !1,
			        enumerable: !1,
			        writable: !0,
			        value: debugStack
			      });
			      Object.defineProperty(type, "_debugTask", {
			        configurable: !1,
			        enumerable: !1,
			        writable: !0,
			        value: debugTask
			      });
			      Object.freeze && (Object.freeze(type.props), Object.freeze(type));
			      return type;
			    }
			    function cloneAndReplaceKey(oldElement, newKey) {
			      newKey = ReactElement(
			        oldElement.type,
			        newKey,
			        oldElement.props,
			        oldElement._owner,
			        oldElement._debugStack,
			        oldElement._debugTask
			      );
			      oldElement._store &&
			        (newKey._store.validated = oldElement._store.validated);
			      return newKey;
			    }
			    function validateChildKeys(node) {
			      isValidElement(node)
			        ? node._store && (node._store.validated = 1)
			        : "object" === typeof node &&
			          null !== node &&
			          node.$$typeof === REACT_LAZY_TYPE &&
			          ("fulfilled" === node._payload.status
			            ? isValidElement(node._payload.value) &&
			              node._payload.value._store &&
			              (node._payload.value._store.validated = 1)
			            : node._store && (node._store.validated = 1));
			    }
			    function isValidElement(object) {
			      return (
			        "object" === typeof object &&
			        null !== object &&
			        object.$$typeof === REACT_ELEMENT_TYPE
			      );
			    }
			    function escape(key) {
			      var escaperLookup = { "=": "=0", ":": "=2" };
			      return (
			        "$" +
			        key.replace(/[=:]/g, function (match) {
			          return escaperLookup[match];
			        })
			      );
			    }
			    function getElementKey(element, index) {
			      return "object" === typeof element &&
			        null !== element &&
			        null != element.key
			        ? (checkKeyStringCoercion(element.key), escape("" + element.key))
			        : index.toString(36);
			    }
			    function resolveThenable(thenable) {
			      switch (thenable.status) {
			        case "fulfilled":
			          return thenable.value;
			        case "rejected":
			          throw thenable.reason;
			        default:
			          switch (
			            ("string" === typeof thenable.status
			              ? thenable.then(noop, noop)
			              : ((thenable.status = "pending"),
			                thenable.then(
			                  function (fulfilledValue) {
			                    "pending" === thenable.status &&
			                      ((thenable.status = "fulfilled"),
			                      (thenable.value = fulfilledValue));
			                  },
			                  function (error) {
			                    "pending" === thenable.status &&
			                      ((thenable.status = "rejected"),
			                      (thenable.reason = error));
			                  }
			                )),
			            thenable.status)
			          ) {
			            case "fulfilled":
			              return thenable.value;
			            case "rejected":
			              throw thenable.reason;
			          }
			      }
			      throw thenable;
			    }
			    function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
			      var type = typeof children;
			      if ("undefined" === type || "boolean" === type) children = null;
			      var invokeCallback = !1;
			      if (null === children) invokeCallback = !0;
			      else
			        switch (type) {
			          case "bigint":
			          case "string":
			          case "number":
			            invokeCallback = !0;
			            break;
			          case "object":
			            switch (children.$$typeof) {
			              case REACT_ELEMENT_TYPE:
			              case REACT_PORTAL_TYPE:
			                invokeCallback = !0;
			                break;
			              case REACT_LAZY_TYPE:
			                return (
			                  (invokeCallback = children._init),
			                  mapIntoArray(
			                    invokeCallback(children._payload),
			                    array,
			                    escapedPrefix,
			                    nameSoFar,
			                    callback
			                  )
			                );
			            }
			        }
			      if (invokeCallback) {
			        invokeCallback = children;
			        callback = callback(invokeCallback);
			        var childKey =
			          "" === nameSoFar ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
			        isArrayImpl(callback)
			          ? ((escapedPrefix = ""),
			            null != childKey &&
			              (escapedPrefix =
			                childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"),
			            mapIntoArray(callback, array, escapedPrefix, "", function (c) {
			              return c;
			            }))
			          : null != callback &&
			            (isValidElement(callback) &&
			              (null != callback.key &&
			                ((invokeCallback && invokeCallback.key === callback.key) ||
			                  checkKeyStringCoercion(callback.key)),
			              (escapedPrefix = cloneAndReplaceKey(
			                callback,
			                escapedPrefix +
			                  (null == callback.key ||
			                  (invokeCallback && invokeCallback.key === callback.key)
			                    ? ""
			                    : ("" + callback.key).replace(
			                        userProvidedKeyEscapeRegex,
			                        "$&/"
			                      ) + "/") +
			                  childKey
			              )),
			              "" !== nameSoFar &&
			                null != invokeCallback &&
			                isValidElement(invokeCallback) &&
			                null == invokeCallback.key &&
			                invokeCallback._store &&
			                !invokeCallback._store.validated &&
			                (escapedPrefix._store.validated = 2),
			              (callback = escapedPrefix)),
			            array.push(callback));
			        return 1;
			      }
			      invokeCallback = 0;
			      childKey = "" === nameSoFar ? "." : nameSoFar + ":";
			      if (isArrayImpl(children))
			        for (var i = 0; i < children.length; i++)
			          (nameSoFar = children[i]),
			            (type = childKey + getElementKey(nameSoFar, i)),
			            (invokeCallback += mapIntoArray(
			              nameSoFar,
			              array,
			              escapedPrefix,
			              type,
			              callback
			            ));
			      else if (((i = getIteratorFn(children)), "function" === typeof i))
			        for (
			          i === children.entries &&
			            (didWarnAboutMaps ||
			              console.warn(
			                "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
			              ),
			            (didWarnAboutMaps = !0)),
			            children = i.call(children),
			            i = 0;
			          !(nameSoFar = children.next()).done;

			        )
			          (nameSoFar = nameSoFar.value),
			            (type = childKey + getElementKey(nameSoFar, i++)),
			            (invokeCallback += mapIntoArray(
			              nameSoFar,
			              array,
			              escapedPrefix,
			              type,
			              callback
			            ));
			      else if ("object" === type) {
			        if ("function" === typeof children.then)
			          return mapIntoArray(
			            resolveThenable(children),
			            array,
			            escapedPrefix,
			            nameSoFar,
			            callback
			          );
			        array = String(children);
			        throw Error(
			          "Objects are not valid as a React child (found: " +
			            ("[object Object]" === array
			              ? "object with keys {" + Object.keys(children).join(", ") + "}"
			              : array) +
			            "). If you meant to render a collection of children, use an array instead."
			        );
			      }
			      return invokeCallback;
			    }
			    function mapChildren(children, func, context) {
			      if (null == children) return children;
			      var result = [],
			        count = 0;
			      mapIntoArray(children, result, "", "", function (child) {
			        return func.call(context, child, count++);
			      });
			      return result;
			    }
			    function lazyInitializer(payload) {
			      if (-1 === payload._status) {
			        var ioInfo = payload._ioInfo;
			        null != ioInfo && (ioInfo.start = ioInfo.end = performance.now());
			        ioInfo = payload._result;
			        var thenable = ioInfo();
			        thenable.then(
			          function (moduleObject) {
			            if (0 === payload._status || -1 === payload._status) {
			              payload._status = 1;
			              payload._result = moduleObject;
			              var _ioInfo = payload._ioInfo;
			              null != _ioInfo && (_ioInfo.end = performance.now());
			              void 0 === thenable.status &&
			                ((thenable.status = "fulfilled"),
			                (thenable.value = moduleObject));
			            }
			          },
			          function (error) {
			            if (0 === payload._status || -1 === payload._status) {
			              payload._status = 2;
			              payload._result = error;
			              var _ioInfo2 = payload._ioInfo;
			              null != _ioInfo2 && (_ioInfo2.end = performance.now());
			              void 0 === thenable.status &&
			                ((thenable.status = "rejected"), (thenable.reason = error));
			            }
			          }
			        );
			        ioInfo = payload._ioInfo;
			        if (null != ioInfo) {
			          ioInfo.value = thenable;
			          var displayName = thenable.displayName;
			          "string" === typeof displayName && (ioInfo.name = displayName);
			        }
			        -1 === payload._status &&
			          ((payload._status = 0), (payload._result = thenable));
			      }
			      if (1 === payload._status)
			        return (
			          (ioInfo = payload._result),
			          void 0 === ioInfo &&
			            console.error(
			              "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?",
			              ioInfo
			            ),
			          "default" in ioInfo ||
			            console.error(
			              "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))",
			              ioInfo
			            ),
			          ioInfo.default
			        );
			      throw payload._result;
			    }
			    function resolveDispatcher() {
			      var dispatcher = ReactSharedInternals.H;
			      null === dispatcher &&
			        console.error(
			          "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
			        );
			      return dispatcher;
			    }
			    function releaseAsyncTransition() {
			      ReactSharedInternals.asyncTransitions--;
			    }
			    function enqueueTask(task) {
			      if (null === enqueueTaskImpl)
			        try {
			          var requireString = ("require" + Math.random()).slice(0, 7);
			          enqueueTaskImpl = (module && module[requireString]).call(
			            module,
			            "timers"
			          ).setImmediate;
			        } catch (_err) {
			          enqueueTaskImpl = function (callback) {
			            !1 === didWarnAboutMessageChannel &&
			              ((didWarnAboutMessageChannel = !0),
			              "undefined" === typeof MessageChannel &&
			                console.error(
			                  "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
			                ));
			            var channel = new MessageChannel();
			            channel.port1.onmessage = callback;
			            channel.port2.postMessage(void 0);
			          };
			        }
			      return enqueueTaskImpl(task);
			    }
			    function aggregateErrors(errors) {
			      return 1 < errors.length && "function" === typeof AggregateError
			        ? new AggregateError(errors)
			        : errors[0];
			    }
			    function popActScope(prevActQueue, prevActScopeDepth) {
			      prevActScopeDepth !== actScopeDepth - 1 &&
			        console.error(
			          "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
			        );
			      actScopeDepth = prevActScopeDepth;
			    }
			    function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
			      var queue = ReactSharedInternals.actQueue;
			      if (null !== queue)
			        if (0 !== queue.length)
			          try {
			            flushActQueue(queue);
			            enqueueTask(function () {
			              return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
			            });
			            return;
			          } catch (error) {
			            ReactSharedInternals.thrownErrors.push(error);
			          }
			        else ReactSharedInternals.actQueue = null;
			      0 < ReactSharedInternals.thrownErrors.length
			        ? ((queue = aggregateErrors(ReactSharedInternals.thrownErrors)),
			          (ReactSharedInternals.thrownErrors.length = 0),
			          reject(queue))
			        : resolve(returnValue);
			    }
			    function flushActQueue(queue) {
			      if (!isFlushing) {
			        isFlushing = !0;
			        var i = 0;
			        try {
			          for (; i < queue.length; i++) {
			            var callback = queue[i];
			            do {
			              ReactSharedInternals.didUsePromise = !1;
			              var continuation = callback(!1);
			              if (null !== continuation) {
			                if (ReactSharedInternals.didUsePromise) {
			                  queue[i] = callback;
			                  queue.splice(0, i);
			                  return;
			                }
			                callback = continuation;
			              } else break;
			            } while (1);
			          }
			          queue.length = 0;
			        } catch (error) {
			          queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
			        } finally {
			          isFlushing = !1;
			        }
			      }
			    }
			    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
			      "function" ===
			        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart &&
			      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
			    var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"),
			      REACT_PORTAL_TYPE = Symbol.for("react.portal"),
			      REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"),
			      REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"),
			      REACT_PROFILER_TYPE = Symbol.for("react.profiler"),
			      REACT_CONSUMER_TYPE = Symbol.for("react.consumer"),
			      REACT_CONTEXT_TYPE = Symbol.for("react.context"),
			      REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"),
			      REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"),
			      REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"),
			      REACT_MEMO_TYPE = Symbol.for("react.memo"),
			      REACT_LAZY_TYPE = Symbol.for("react.lazy"),
			      REACT_ACTIVITY_TYPE = Symbol.for("react.activity"),
			      MAYBE_ITERATOR_SYMBOL = Symbol.iterator,
			      didWarnStateUpdateForUnmountedComponent = {},
			      ReactNoopUpdateQueue = {
			        isMounted: function () {
			          return !1;
			        },
			        enqueueForceUpdate: function (publicInstance) {
			          warnNoop(publicInstance, "forceUpdate");
			        },
			        enqueueReplaceState: function (publicInstance) {
			          warnNoop(publicInstance, "replaceState");
			        },
			        enqueueSetState: function (publicInstance) {
			          warnNoop(publicInstance, "setState");
			        }
			      },
			      assign = Object.assign,
			      emptyObject = {};
			    Object.freeze(emptyObject);
			    Component.prototype.isReactComponent = {};
			    Component.prototype.setState = function (partialState, callback) {
			      if (
			        "object" !== typeof partialState &&
			        "function" !== typeof partialState &&
			        null != partialState
			      )
			        throw Error(
			          "takes an object of state variables to update or a function which returns an object of state variables."
			        );
			      this.updater.enqueueSetState(this, partialState, callback, "setState");
			    };
			    Component.prototype.forceUpdate = function (callback) {
			      this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
			    };
			    var deprecatedAPIs = {
			      isMounted: [
			        "isMounted",
			        "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
			      ],
			      replaceState: [
			        "replaceState",
			        "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
			      ]
			    };
			    for (fnName in deprecatedAPIs)
			      deprecatedAPIs.hasOwnProperty(fnName) &&
			        defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
			    ComponentDummy.prototype = Component.prototype;
			    deprecatedAPIs = PureComponent.prototype = new ComponentDummy();
			    deprecatedAPIs.constructor = PureComponent;
			    assign(deprecatedAPIs, Component.prototype);
			    deprecatedAPIs.isPureReactComponent = !0;
			    var isArrayImpl = Array.isArray,
			      REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"),
			      ReactSharedInternals = {
			        H: null,
			        A: null,
			        T: null,
			        S: null,
			        actQueue: null,
			        asyncTransitions: 0,
			        isBatchingLegacy: !1,
			        didScheduleLegacyUpdate: !1,
			        didUsePromise: !1,
			        thrownErrors: [],
			        getCurrentStack: null,
			        recentlyCreatedOwnerStacks: 0
			      },
			      hasOwnProperty = Object.prototype.hasOwnProperty,
			      createTask = console.createTask
			        ? console.createTask
			        : function () {
			            return null;
			          };
			    deprecatedAPIs = {
			      react_stack_bottom_frame: function (callStackForError) {
			        return callStackForError();
			      }
			    };
			    var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
			    var didWarnAboutElementRef = {};
			    var unknownOwnerDebugStack = deprecatedAPIs.react_stack_bottom_frame.bind(
			      deprecatedAPIs,
			      UnknownOwner
			    )();
			    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
			    var didWarnAboutMaps = !1,
			      userProvidedKeyEscapeRegex = /\/+/g,
			      reportGlobalError =
			        "function" === typeof reportError
			          ? reportError
			          : function (error) {
			              if (
			                "object" === typeof window &&
			                "function" === typeof window.ErrorEvent
			              ) {
			                var event = new window.ErrorEvent("error", {
			                  bubbles: !0,
			                  cancelable: !0,
			                  message:
			                    "object" === typeof error &&
			                    null !== error &&
			                    "string" === typeof error.message
			                      ? String(error.message)
			                      : String(error),
			                  error: error
			                });
			                if (!window.dispatchEvent(event)) return;
			              } else if (
			                "object" === typeof process &&
			                "function" === typeof process.emit
			              ) {
			                process.emit("uncaughtException", error);
			                return;
			              }
			              console.error(error);
			            },
			      didWarnAboutMessageChannel = !1,
			      enqueueTaskImpl = null,
			      actScopeDepth = 0,
			      didWarnNoAwaitAct = !1,
			      isFlushing = !1,
			      queueSeveralMicrotasks =
			        "function" === typeof queueMicrotask
			          ? function (callback) {
			              queueMicrotask(function () {
			                return queueMicrotask(callback);
			              });
			            }
			          : enqueueTask;
			    deprecatedAPIs = Object.freeze({
			      __proto__: null,
			      c: function (size) {
			        return resolveDispatcher().useMemoCache(size);
			      }
			    });
			    var fnName = {
			      map: mapChildren,
			      forEach: function (children, forEachFunc, forEachContext) {
			        mapChildren(
			          children,
			          function () {
			            forEachFunc.apply(this, arguments);
			          },
			          forEachContext
			        );
			      },
			      count: function (children) {
			        var n = 0;
			        mapChildren(children, function () {
			          n++;
			        });
			        return n;
			      },
			      toArray: function (children) {
			        return (
			          mapChildren(children, function (child) {
			            return child;
			          }) || []
			        );
			      },
			      only: function (children) {
			        if (!isValidElement(children))
			          throw Error(
			            "React.Children.only expected to receive a single React element child."
			          );
			        return children;
			      }
			    };
			    exports.Activity = REACT_ACTIVITY_TYPE;
			    exports.Children = fnName;
			    exports.Component = Component;
			    exports.Fragment = REACT_FRAGMENT_TYPE;
			    exports.Profiler = REACT_PROFILER_TYPE;
			    exports.PureComponent = PureComponent;
			    exports.StrictMode = REACT_STRICT_MODE_TYPE;
			    exports.Suspense = REACT_SUSPENSE_TYPE;
			    exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
			      ReactSharedInternals;
			    exports.__COMPILER_RUNTIME = deprecatedAPIs;
			    exports.act = function (callback) {
			      var prevActQueue = ReactSharedInternals.actQueue,
			        prevActScopeDepth = actScopeDepth;
			      actScopeDepth++;
			      var queue = (ReactSharedInternals.actQueue =
			          null !== prevActQueue ? prevActQueue : []),
			        didAwaitActCall = !1;
			      try {
			        var result = callback();
			      } catch (error) {
			        ReactSharedInternals.thrownErrors.push(error);
			      }
			      if (0 < ReactSharedInternals.thrownErrors.length)
			        throw (
			          (popActScope(prevActQueue, prevActScopeDepth),
			          (callback = aggregateErrors(ReactSharedInternals.thrownErrors)),
			          (ReactSharedInternals.thrownErrors.length = 0),
			          callback)
			        );
			      if (
			        null !== result &&
			        "object" === typeof result &&
			        "function" === typeof result.then
			      ) {
			        var thenable = result;
			        queueSeveralMicrotasks(function () {
			          didAwaitActCall ||
			            didWarnNoAwaitAct ||
			            ((didWarnNoAwaitAct = !0),
			            console.error(
			              "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
			            ));
			        });
			        return {
			          then: function (resolve, reject) {
			            didAwaitActCall = !0;
			            thenable.then(
			              function (returnValue) {
			                popActScope(prevActQueue, prevActScopeDepth);
			                if (0 === prevActScopeDepth) {
			                  try {
			                    flushActQueue(queue),
			                      enqueueTask(function () {
			                        return recursivelyFlushAsyncActWork(
			                          returnValue,
			                          resolve,
			                          reject
			                        );
			                      });
			                  } catch (error$0) {
			                    ReactSharedInternals.thrownErrors.push(error$0);
			                  }
			                  if (0 < ReactSharedInternals.thrownErrors.length) {
			                    var _thrownError = aggregateErrors(
			                      ReactSharedInternals.thrownErrors
			                    );
			                    ReactSharedInternals.thrownErrors.length = 0;
			                    reject(_thrownError);
			                  }
			                } else resolve(returnValue);
			              },
			              function (error) {
			                popActScope(prevActQueue, prevActScopeDepth);
			                0 < ReactSharedInternals.thrownErrors.length
			                  ? ((error = aggregateErrors(
			                      ReactSharedInternals.thrownErrors
			                    )),
			                    (ReactSharedInternals.thrownErrors.length = 0),
			                    reject(error))
			                  : reject(error);
			              }
			            );
			          }
			        };
			      }
			      var returnValue$jscomp$0 = result;
			      popActScope(prevActQueue, prevActScopeDepth);
			      0 === prevActScopeDepth &&
			        (flushActQueue(queue),
			        0 !== queue.length &&
			          queueSeveralMicrotasks(function () {
			            didAwaitActCall ||
			              didWarnNoAwaitAct ||
			              ((didWarnNoAwaitAct = !0),
			              console.error(
			                "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
			              ));
			          }),
			        (ReactSharedInternals.actQueue = null));
			      if (0 < ReactSharedInternals.thrownErrors.length)
			        throw (
			          ((callback = aggregateErrors(ReactSharedInternals.thrownErrors)),
			          (ReactSharedInternals.thrownErrors.length = 0),
			          callback)
			        );
			      return {
			        then: function (resolve, reject) {
			          didAwaitActCall = !0;
			          0 === prevActScopeDepth
			            ? ((ReactSharedInternals.actQueue = queue),
			              enqueueTask(function () {
			                return recursivelyFlushAsyncActWork(
			                  returnValue$jscomp$0,
			                  resolve,
			                  reject
			                );
			              }))
			            : resolve(returnValue$jscomp$0);
			        }
			      };
			    };
			    exports.cache = function (fn) {
			      return function () {
			        return fn.apply(null, arguments);
			      };
			    };
			    exports.cacheSignal = function () {
			      return null;
			    };
			    exports.captureOwnerStack = function () {
			      var getCurrentStack = ReactSharedInternals.getCurrentStack;
			      return null === getCurrentStack ? null : getCurrentStack();
			    };
			    exports.cloneElement = function (element, config, children) {
			      if (null === element || void 0 === element)
			        throw Error(
			          "The argument must be a React element, but you passed " +
			            element +
			            "."
			        );
			      var props = assign({}, element.props),
			        key = element.key,
			        owner = element._owner;
			      if (null != config) {
			        var JSCompiler_inline_result;
			        a: {
			          if (
			            hasOwnProperty.call(config, "ref") &&
			            (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(
			              config,
			              "ref"
			            ).get) &&
			            JSCompiler_inline_result.isReactWarning
			          ) {
			            JSCompiler_inline_result = !1;
			            break a;
			          }
			          JSCompiler_inline_result = void 0 !== config.ref;
			        }
			        JSCompiler_inline_result && (owner = getOwner());
			        hasValidKey(config) &&
			          (checkKeyStringCoercion(config.key), (key = "" + config.key));
			        for (propName in config)
			          !hasOwnProperty.call(config, propName) ||
			            "key" === propName ||
			            "__self" === propName ||
			            "__source" === propName ||
			            ("ref" === propName && void 0 === config.ref) ||
			            (props[propName] = config[propName]);
			      }
			      var propName = arguments.length - 2;
			      if (1 === propName) props.children = children;
			      else if (1 < propName) {
			        JSCompiler_inline_result = Array(propName);
			        for (var i = 0; i < propName; i++)
			          JSCompiler_inline_result[i] = arguments[i + 2];
			        props.children = JSCompiler_inline_result;
			      }
			      props = ReactElement(
			        element.type,
			        key,
			        props,
			        owner,
			        element._debugStack,
			        element._debugTask
			      );
			      for (key = 2; key < arguments.length; key++)
			        validateChildKeys(arguments[key]);
			      return props;
			    };
			    exports.createContext = function (defaultValue) {
			      defaultValue = {
			        $$typeof: REACT_CONTEXT_TYPE,
			        _currentValue: defaultValue,
			        _currentValue2: defaultValue,
			        _threadCount: 0,
			        Provider: null,
			        Consumer: null
			      };
			      defaultValue.Provider = defaultValue;
			      defaultValue.Consumer = {
			        $$typeof: REACT_CONSUMER_TYPE,
			        _context: defaultValue
			      };
			      defaultValue._currentRenderer = null;
			      defaultValue._currentRenderer2 = null;
			      return defaultValue;
			    };
			    exports.createElement = function (type, config, children) {
			      for (var i = 2; i < arguments.length; i++)
			        validateChildKeys(arguments[i]);
			      i = {};
			      var key = null;
			      if (null != config)
			        for (propName in (didWarnAboutOldJSXRuntime ||
			          !("__self" in config) ||
			          "key" in config ||
			          ((didWarnAboutOldJSXRuntime = !0),
			          console.warn(
			            "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
			          )),
			        hasValidKey(config) &&
			          (checkKeyStringCoercion(config.key), (key = "" + config.key)),
			        config))
			          hasOwnProperty.call(config, propName) &&
			            "key" !== propName &&
			            "__self" !== propName &&
			            "__source" !== propName &&
			            (i[propName] = config[propName]);
			      var childrenLength = arguments.length - 2;
			      if (1 === childrenLength) i.children = children;
			      else if (1 < childrenLength) {
			        for (
			          var childArray = Array(childrenLength), _i = 0;
			          _i < childrenLength;
			          _i++
			        )
			          childArray[_i] = arguments[_i + 2];
			        Object.freeze && Object.freeze(childArray);
			        i.children = childArray;
			      }
			      if (type && type.defaultProps)
			        for (propName in ((childrenLength = type.defaultProps), childrenLength))
			          void 0 === i[propName] && (i[propName] = childrenLength[propName]);
			      key &&
			        defineKeyPropWarningGetter(
			          i,
			          "function" === typeof type
			            ? type.displayName || type.name || "Unknown"
			            : type
			        );
			      var propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
			      return ReactElement(
			        type,
			        key,
			        i,
			        getOwner(),
			        propName ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
			        propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask
			      );
			    };
			    exports.createRef = function () {
			      var refObject = { current: null };
			      Object.seal(refObject);
			      return refObject;
			    };
			    exports.forwardRef = function (render) {
			      null != render && render.$$typeof === REACT_MEMO_TYPE
			        ? console.error(
			            "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
			          )
			        : "function" !== typeof render
			          ? console.error(
			              "forwardRef requires a render function but was given %s.",
			              null === render ? "null" : typeof render
			            )
			          : 0 !== render.length &&
			            2 !== render.length &&
			            console.error(
			              "forwardRef render functions accept exactly two parameters: props and ref. %s",
			              1 === render.length
			                ? "Did you forget to use the ref parameter?"
			                : "Any additional parameter will be undefined."
			            );
			      null != render &&
			        null != render.defaultProps &&
			        console.error(
			          "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
			        );
			      var elementType = { $$typeof: REACT_FORWARD_REF_TYPE, render: render },
			        ownName;
			      Object.defineProperty(elementType, "displayName", {
			        enumerable: !1,
			        configurable: !0,
			        get: function () {
			          return ownName;
			        },
			        set: function (name) {
			          ownName = name;
			          render.name ||
			            render.displayName ||
			            (Object.defineProperty(render, "name", { value: name }),
			            (render.displayName = name));
			        }
			      });
			      return elementType;
			    };
			    exports.isValidElement = isValidElement;
			    exports.lazy = function (ctor) {
			      ctor = { _status: -1, _result: ctor };
			      var lazyType = {
			          $$typeof: REACT_LAZY_TYPE,
			          _payload: ctor,
			          _init: lazyInitializer
			        },
			        ioInfo = {
			          name: "lazy",
			          start: -1,
			          end: -1,
			          value: null,
			          owner: null,
			          debugStack: Error("react-stack-top-frame"),
			          debugTask: console.createTask ? console.createTask("lazy()") : null
			        };
			      ctor._ioInfo = ioInfo;
			      lazyType._debugInfo = [{ awaited: ioInfo }];
			      return lazyType;
			    };
			    exports.memo = function (type, compare) {
			      null == type &&
			        console.error(
			          "memo: The first argument must be a component. Instead received: %s",
			          null === type ? "null" : typeof type
			        );
			      compare = {
			        $$typeof: REACT_MEMO_TYPE,
			        type: type,
			        compare: void 0 === compare ? null : compare
			      };
			      var ownName;
			      Object.defineProperty(compare, "displayName", {
			        enumerable: !1,
			        configurable: !0,
			        get: function () {
			          return ownName;
			        },
			        set: function (name) {
			          ownName = name;
			          type.name ||
			            type.displayName ||
			            (Object.defineProperty(type, "name", { value: name }),
			            (type.displayName = name));
			        }
			      });
			      return compare;
			    };
			    exports.startTransition = function (scope) {
			      var prevTransition = ReactSharedInternals.T,
			        currentTransition = {};
			      currentTransition._updatedFibers = new Set();
			      ReactSharedInternals.T = currentTransition;
			      try {
			        var returnValue = scope(),
			          onStartTransitionFinish = ReactSharedInternals.S;
			        null !== onStartTransitionFinish &&
			          onStartTransitionFinish(currentTransition, returnValue);
			        "object" === typeof returnValue &&
			          null !== returnValue &&
			          "function" === typeof returnValue.then &&
			          (ReactSharedInternals.asyncTransitions++,
			          returnValue.then(releaseAsyncTransition, releaseAsyncTransition),
			          returnValue.then(noop, reportGlobalError));
			      } catch (error) {
			        reportGlobalError(error);
			      } finally {
			        null === prevTransition &&
			          currentTransition._updatedFibers &&
			          ((scope = currentTransition._updatedFibers.size),
			          currentTransition._updatedFibers.clear(),
			          10 < scope &&
			            console.warn(
			              "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
			            )),
			          null !== prevTransition &&
			            null !== currentTransition.types &&
			            (null !== prevTransition.types &&
			              prevTransition.types !== currentTransition.types &&
			              console.error(
			                "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
			              ),
			            (prevTransition.types = currentTransition.types)),
			          (ReactSharedInternals.T = prevTransition);
			      }
			    };
			    exports.unstable_useCacheRefresh = function () {
			      return resolveDispatcher().useCacheRefresh();
			    };
			    exports.use = function (usable) {
			      return resolveDispatcher().use(usable);
			    };
			    exports.useActionState = function (action, initialState, permalink) {
			      return resolveDispatcher().useActionState(
			        action,
			        initialState,
			        permalink
			      );
			    };
			    exports.useCallback = function (callback, deps) {
			      return resolveDispatcher().useCallback(callback, deps);
			    };
			    exports.useContext = function (Context) {
			      var dispatcher = resolveDispatcher();
			      Context.$$typeof === REACT_CONSUMER_TYPE &&
			        console.error(
			          "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
			        );
			      return dispatcher.useContext(Context);
			    };
			    exports.useDebugValue = function (value, formatterFn) {
			      return resolveDispatcher().useDebugValue(value, formatterFn);
			    };
			    exports.useDeferredValue = function (value, initialValue) {
			      return resolveDispatcher().useDeferredValue(value, initialValue);
			    };
			    exports.useEffect = function (create, deps) {
			      null == create &&
			        console.warn(
			          "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
			        );
			      return resolveDispatcher().useEffect(create, deps);
			    };
			    exports.useEffectEvent = function (callback) {
			      return resolveDispatcher().useEffectEvent(callback);
			    };
			    exports.useId = function () {
			      return resolveDispatcher().useId();
			    };
			    exports.useImperativeHandle = function (ref, create, deps) {
			      return resolveDispatcher().useImperativeHandle(ref, create, deps);
			    };
			    exports.useInsertionEffect = function (create, deps) {
			      null == create &&
			        console.warn(
			          "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
			        );
			      return resolveDispatcher().useInsertionEffect(create, deps);
			    };
			    exports.useLayoutEffect = function (create, deps) {
			      null == create &&
			        console.warn(
			          "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
			        );
			      return resolveDispatcher().useLayoutEffect(create, deps);
			    };
			    exports.useMemo = function (create, deps) {
			      return resolveDispatcher().useMemo(create, deps);
			    };
			    exports.useOptimistic = function (passthrough, reducer) {
			      return resolveDispatcher().useOptimistic(passthrough, reducer);
			    };
			    exports.useReducer = function (reducer, initialArg, init) {
			      return resolveDispatcher().useReducer(reducer, initialArg, init);
			    };
			    exports.useRef = function (initialValue) {
			      return resolveDispatcher().useRef(initialValue);
			    };
			    exports.useState = function (initialState) {
			      return resolveDispatcher().useState(initialState);
			    };
			    exports.useSyncExternalStore = function (
			      subscribe,
			      getSnapshot,
			      getServerSnapshot
			    ) {
			      return resolveDispatcher().useSyncExternalStore(
			        subscribe,
			        getSnapshot,
			        getServerSnapshot
			      );
			    };
			    exports.useTransition = function () {
			      return resolveDispatcher().useTransition();
			    };
			    exports.version = "19.2.4";
			    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
			      "function" ===
			        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop &&
			      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
			  })(); 
		} (react_development, react_development.exports));
		return react_development.exports;
	}

	var hasRequiredReact;

	function requireReact () {
		if (hasRequiredReact) return react.exports;
		hasRequiredReact = 1;

		if (process.env.NODE_ENV === 'production') {
		  react.exports = requireReact_production();
		} else {
		  react.exports = requireReact_development();
		}
		return react.exports;
	}

	var reactExports = requireReact();
	var React$1 = /*@__PURE__*/getDefaultExportFromCjs(reactExports);

	var reactDom = {exports: {}};

	var reactDom_production = {};

	/**
	 * @license React
	 * react-dom.production.js
	 *
	 * Copyright (c) Meta Platforms, Inc. and affiliates.
	 *
	 * This source code is licensed under the MIT license found in the
	 * LICENSE file in the root directory of this source tree.
	 */

	var hasRequiredReactDom_production;

	function requireReactDom_production () {
		if (hasRequiredReactDom_production) return reactDom_production;
		hasRequiredReactDom_production = 1;
		var React = requireReact();
		function formatProdErrorMessage(code) {
		  var url = "https://react.dev/errors/" + code;
		  if (1 < arguments.length) {
		    url += "?args[]=" + encodeURIComponent(arguments[1]);
		    for (var i = 2; i < arguments.length; i++)
		      url += "&args[]=" + encodeURIComponent(arguments[i]);
		  }
		  return (
		    "Minified React error #" +
		    code +
		    "; visit " +
		    url +
		    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
		  );
		}
		function noop() {}
		var Internals = {
		    d: {
		      f: noop,
		      r: function () {
		        throw Error(formatProdErrorMessage(522));
		      },
		      D: noop,
		      C: noop,
		      L: noop,
		      m: noop,
		      X: noop,
		      S: noop,
		      M: noop
		    },
		    p: 0,
		    findDOMNode: null
		  },
		  REACT_PORTAL_TYPE = Symbol.for("react.portal");
		function createPortal$1(children, containerInfo, implementation) {
		  var key =
		    3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
		  return {
		    $$typeof: REACT_PORTAL_TYPE,
		    key: null == key ? null : "" + key,
		    children: children,
		    containerInfo: containerInfo,
		    implementation: implementation
		  };
		}
		var ReactSharedInternals =
		  React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		function getCrossOriginStringAs(as, input) {
		  if ("font" === as) return "";
		  if ("string" === typeof input)
		    return "use-credentials" === input ? input : "";
		}
		reactDom_production.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
		  Internals;
		reactDom_production.createPortal = function (children, container) {
		  var key =
		    2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
		  if (
		    !container ||
		    (1 !== container.nodeType &&
		      9 !== container.nodeType &&
		      11 !== container.nodeType)
		  )
		    throw Error(formatProdErrorMessage(299));
		  return createPortal$1(children, container, null, key);
		};
		reactDom_production.flushSync = function (fn) {
		  var previousTransition = ReactSharedInternals.T,
		    previousUpdatePriority = Internals.p;
		  try {
		    if (((ReactSharedInternals.T = null), (Internals.p = 2), fn)) return fn();
		  } finally {
		    (ReactSharedInternals.T = previousTransition),
		      (Internals.p = previousUpdatePriority),
		      Internals.d.f();
		  }
		};
		reactDom_production.preconnect = function (href, options) {
		  "string" === typeof href &&
		    (options
		      ? ((options = options.crossOrigin),
		        (options =
		          "string" === typeof options
		            ? "use-credentials" === options
		              ? options
		              : ""
		            : void 0))
		      : (options = null),
		    Internals.d.C(href, options));
		};
		reactDom_production.prefetchDNS = function (href) {
		  "string" === typeof href && Internals.d.D(href);
		};
		reactDom_production.preinit = function (href, options) {
		  if ("string" === typeof href && options && "string" === typeof options.as) {
		    var as = options.as,
		      crossOrigin = getCrossOriginStringAs(as, options.crossOrigin),
		      integrity =
		        "string" === typeof options.integrity ? options.integrity : void 0,
		      fetchPriority =
		        "string" === typeof options.fetchPriority
		          ? options.fetchPriority
		          : void 0;
		    "style" === as
		      ? Internals.d.S(
		          href,
		          "string" === typeof options.precedence ? options.precedence : void 0,
		          {
		            crossOrigin: crossOrigin,
		            integrity: integrity,
		            fetchPriority: fetchPriority
		          }
		        )
		      : "script" === as &&
		        Internals.d.X(href, {
		          crossOrigin: crossOrigin,
		          integrity: integrity,
		          fetchPriority: fetchPriority,
		          nonce: "string" === typeof options.nonce ? options.nonce : void 0
		        });
		  }
		};
		reactDom_production.preinitModule = function (href, options) {
		  if ("string" === typeof href)
		    if ("object" === typeof options && null !== options) {
		      if (null == options.as || "script" === options.as) {
		        var crossOrigin = getCrossOriginStringAs(
		          options.as,
		          options.crossOrigin
		        );
		        Internals.d.M(href, {
		          crossOrigin: crossOrigin,
		          integrity:
		            "string" === typeof options.integrity ? options.integrity : void 0,
		          nonce: "string" === typeof options.nonce ? options.nonce : void 0
		        });
		      }
		    } else null == options && Internals.d.M(href);
		};
		reactDom_production.preload = function (href, options) {
		  if (
		    "string" === typeof href &&
		    "object" === typeof options &&
		    null !== options &&
		    "string" === typeof options.as
		  ) {
		    var as = options.as,
		      crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
		    Internals.d.L(href, as, {
		      crossOrigin: crossOrigin,
		      integrity:
		        "string" === typeof options.integrity ? options.integrity : void 0,
		      nonce: "string" === typeof options.nonce ? options.nonce : void 0,
		      type: "string" === typeof options.type ? options.type : void 0,
		      fetchPriority:
		        "string" === typeof options.fetchPriority
		          ? options.fetchPriority
		          : void 0,
		      referrerPolicy:
		        "string" === typeof options.referrerPolicy
		          ? options.referrerPolicy
		          : void 0,
		      imageSrcSet:
		        "string" === typeof options.imageSrcSet ? options.imageSrcSet : void 0,
		      imageSizes:
		        "string" === typeof options.imageSizes ? options.imageSizes : void 0,
		      media: "string" === typeof options.media ? options.media : void 0
		    });
		  }
		};
		reactDom_production.preloadModule = function (href, options) {
		  if ("string" === typeof href)
		    if (options) {
		      var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
		      Internals.d.m(href, {
		        as:
		          "string" === typeof options.as && "script" !== options.as
		            ? options.as
		            : void 0,
		        crossOrigin: crossOrigin,
		        integrity:
		          "string" === typeof options.integrity ? options.integrity : void 0
		      });
		    } else Internals.d.m(href);
		};
		reactDom_production.requestFormReset = function (form) {
		  Internals.d.r(form);
		};
		reactDom_production.unstable_batchedUpdates = function (fn, a) {
		  return fn(a);
		};
		reactDom_production.useFormState = function (action, initialState, permalink) {
		  return ReactSharedInternals.H.useFormState(action, initialState, permalink);
		};
		reactDom_production.useFormStatus = function () {
		  return ReactSharedInternals.H.useHostTransitionStatus();
		};
		reactDom_production.version = "19.2.4";
		return reactDom_production;
	}

	var reactDom_development = {};

	/**
	 * @license React
	 * react-dom.development.js
	 *
	 * Copyright (c) Meta Platforms, Inc. and affiliates.
	 *
	 * This source code is licensed under the MIT license found in the
	 * LICENSE file in the root directory of this source tree.
	 */

	var hasRequiredReactDom_development;

	function requireReactDom_development () {
		if (hasRequiredReactDom_development) return reactDom_development;
		hasRequiredReactDom_development = 1;
		"production" !== process.env.NODE_ENV &&
		  (function () {
		    function noop() {}
		    function testStringCoercion(value) {
		      return "" + value;
		    }
		    function createPortal$1(children, containerInfo, implementation) {
		      var key =
		        3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
		      try {
		        testStringCoercion(key);
		        var JSCompiler_inline_result = !1;
		      } catch (e) {
		        JSCompiler_inline_result = !0;
		      }
		      JSCompiler_inline_result &&
		        (console.error(
		          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
		          ("function" === typeof Symbol &&
		            Symbol.toStringTag &&
		            key[Symbol.toStringTag]) ||
		            key.constructor.name ||
		            "Object"
		        ),
		        testStringCoercion(key));
		      return {
		        $$typeof: REACT_PORTAL_TYPE,
		        key: null == key ? null : "" + key,
		        children: children,
		        containerInfo: containerInfo,
		        implementation: implementation
		      };
		    }
		    function getCrossOriginStringAs(as, input) {
		      if ("font" === as) return "";
		      if ("string" === typeof input)
		        return "use-credentials" === input ? input : "";
		    }
		    function getValueDescriptorExpectingObjectForWarning(thing) {
		      return null === thing
		        ? "`null`"
		        : void 0 === thing
		          ? "`undefined`"
		          : "" === thing
		            ? "an empty string"
		            : 'something with type "' + typeof thing + '"';
		    }
		    function getValueDescriptorExpectingEnumForWarning(thing) {
		      return null === thing
		        ? "`null`"
		        : void 0 === thing
		          ? "`undefined`"
		          : "" === thing
		            ? "an empty string"
		            : "string" === typeof thing
		              ? JSON.stringify(thing)
		              : "number" === typeof thing
		                ? "`" + thing + "`"
		                : 'something with type "' + typeof thing + '"';
		    }
		    function resolveDispatcher() {
		      var dispatcher = ReactSharedInternals.H;
		      null === dispatcher &&
		        console.error(
		          "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
		        );
		      return dispatcher;
		    }
		    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
		      "function" ===
		        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart &&
		      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
		    var React = requireReact(),
		      Internals = {
		        d: {
		          f: noop,
		          r: function () {
		            throw Error(
		              "Invalid form element. requestFormReset must be passed a form that was rendered by React."
		            );
		          },
		          D: noop,
		          C: noop,
		          L: noop,
		          m: noop,
		          X: noop,
		          S: noop,
		          M: noop
		        },
		        p: 0,
		        findDOMNode: null
		      },
		      REACT_PORTAL_TYPE = Symbol.for("react.portal"),
		      ReactSharedInternals =
		        React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		    ("function" === typeof Map &&
		      null != Map.prototype &&
		      "function" === typeof Map.prototype.forEach &&
		      "function" === typeof Set &&
		      null != Set.prototype &&
		      "function" === typeof Set.prototype.clear &&
		      "function" === typeof Set.prototype.forEach) ||
		      console.error(
		        "React depends on Map and Set built-in types. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"
		      );
		    reactDom_development.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
		      Internals;
		    reactDom_development.createPortal = function (children, container) {
		      var key =
		        2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
		      if (
		        !container ||
		        (1 !== container.nodeType &&
		          9 !== container.nodeType &&
		          11 !== container.nodeType)
		      )
		        throw Error("Target container is not a DOM element.");
		      return createPortal$1(children, container, null, key);
		    };
		    reactDom_development.flushSync = function (fn) {
		      var previousTransition = ReactSharedInternals.T,
		        previousUpdatePriority = Internals.p;
		      try {
		        if (((ReactSharedInternals.T = null), (Internals.p = 2), fn))
		          return fn();
		      } finally {
		        (ReactSharedInternals.T = previousTransition),
		          (Internals.p = previousUpdatePriority),
		          Internals.d.f() &&
		            console.error(
		              "flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task."
		            );
		      }
		    };
		    reactDom_development.preconnect = function (href, options) {
		      "string" === typeof href && href
		        ? null != options && "object" !== typeof options
		          ? console.error(
		              "ReactDOM.preconnect(): Expected the `options` argument (second) to be an object but encountered %s instead. The only supported option at this time is `crossOrigin` which accepts a string.",
		              getValueDescriptorExpectingEnumForWarning(options)
		            )
		          : null != options &&
		            "string" !== typeof options.crossOrigin &&
		            console.error(
		              "ReactDOM.preconnect(): Expected the `crossOrigin` option (second argument) to be a string but encountered %s instead. Try removing this option or passing a string value instead.",
		              getValueDescriptorExpectingObjectForWarning(options.crossOrigin)
		            )
		        : console.error(
		            "ReactDOM.preconnect(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
		            getValueDescriptorExpectingObjectForWarning(href)
		          );
		      "string" === typeof href &&
		        (options
		          ? ((options = options.crossOrigin),
		            (options =
		              "string" === typeof options
		                ? "use-credentials" === options
		                  ? options
		                  : ""
		                : void 0))
		          : (options = null),
		        Internals.d.C(href, options));
		    };
		    reactDom_development.prefetchDNS = function (href) {
		      if ("string" !== typeof href || !href)
		        console.error(
		          "ReactDOM.prefetchDNS(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
		          getValueDescriptorExpectingObjectForWarning(href)
		        );
		      else if (1 < arguments.length) {
		        var options = arguments[1];
		        "object" === typeof options && options.hasOwnProperty("crossOrigin")
		          ? console.error(
		              "ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. It looks like the you are attempting to set a crossOrigin property for this DNS lookup hint. Browsers do not perform DNS queries using CORS and setting this attribute on the resource hint has no effect. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",
		              getValueDescriptorExpectingEnumForWarning(options)
		            )
		          : console.error(
		              "ReactDOM.prefetchDNS(): Expected only one argument, `href`, but encountered %s as a second argument instead. This argument is reserved for future options and is currently disallowed. Try calling ReactDOM.prefetchDNS() with just a single string argument, `href`.",
		              getValueDescriptorExpectingEnumForWarning(options)
		            );
		      }
		      "string" === typeof href && Internals.d.D(href);
		    };
		    reactDom_development.preinit = function (href, options) {
		      "string" === typeof href && href
		        ? null == options || "object" !== typeof options
		          ? console.error(
		              "ReactDOM.preinit(): Expected the `options` argument (second) to be an object with an `as` property describing the type of resource to be preinitialized but encountered %s instead.",
		              getValueDescriptorExpectingEnumForWarning(options)
		            )
		          : "style" !== options.as &&
		            "script" !== options.as &&
		            console.error(
		              'ReactDOM.preinit(): Expected the `as` property in the `options` argument (second) to contain a valid value describing the type of resource to be preinitialized but encountered %s instead. Valid values for `as` are "style" and "script".',
		              getValueDescriptorExpectingEnumForWarning(options.as)
		            )
		        : console.error(
		            "ReactDOM.preinit(): Expected the `href` argument (first) to be a non-empty string but encountered %s instead.",
		            getValueDescriptorExpectingObjectForWarning(href)
		          );
		      if (
		        "string" === typeof href &&
		        options &&
		        "string" === typeof options.as
		      ) {
		        var as = options.as,
		          crossOrigin = getCrossOriginStringAs(as, options.crossOrigin),
		          integrity =
		            "string" === typeof options.integrity ? options.integrity : void 0,
		          fetchPriority =
		            "string" === typeof options.fetchPriority
		              ? options.fetchPriority
		              : void 0;
		        "style" === as
		          ? Internals.d.S(
		              href,
		              "string" === typeof options.precedence
		                ? options.precedence
		                : void 0,
		              {
		                crossOrigin: crossOrigin,
		                integrity: integrity,
		                fetchPriority: fetchPriority
		              }
		            )
		          : "script" === as &&
		            Internals.d.X(href, {
		              crossOrigin: crossOrigin,
		              integrity: integrity,
		              fetchPriority: fetchPriority,
		              nonce: "string" === typeof options.nonce ? options.nonce : void 0
		            });
		      }
		    };
		    reactDom_development.preinitModule = function (href, options) {
		      var encountered = "";
		      ("string" === typeof href && href) ||
		        (encountered +=
		          " The `href` argument encountered was " +
		          getValueDescriptorExpectingObjectForWarning(href) +
		          ".");
		      void 0 !== options && "object" !== typeof options
		        ? (encountered +=
		            " The `options` argument encountered was " +
		            getValueDescriptorExpectingObjectForWarning(options) +
		            ".")
		        : options &&
		          "as" in options &&
		          "script" !== options.as &&
		          (encountered +=
		            " The `as` option encountered was " +
		            getValueDescriptorExpectingEnumForWarning(options.as) +
		            ".");
		      if (encountered)
		        console.error(
		          "ReactDOM.preinitModule(): Expected up to two arguments, a non-empty `href` string and, optionally, an `options` object with a valid `as` property.%s",
		          encountered
		        );
		      else
		        switch (
		          ((encountered =
		            options && "string" === typeof options.as ? options.as : "script"),
		          encountered)
		        ) {
		          case "script":
		            break;
		          default:
		            (encountered =
		              getValueDescriptorExpectingEnumForWarning(encountered)),
		              console.error(
		                'ReactDOM.preinitModule(): Currently the only supported "as" type for this function is "script" but received "%s" instead. This warning was generated for `href` "%s". In the future other module types will be supported, aligning with the import-attributes proposal. Learn more here: (https://github.com/tc39/proposal-import-attributes)',
		                encountered,
		                href
		              );
		        }
		      if ("string" === typeof href)
		        if ("object" === typeof options && null !== options) {
		          if (null == options.as || "script" === options.as)
		            (encountered = getCrossOriginStringAs(
		              options.as,
		              options.crossOrigin
		            )),
		              Internals.d.M(href, {
		                crossOrigin: encountered,
		                integrity:
		                  "string" === typeof options.integrity
		                    ? options.integrity
		                    : void 0,
		                nonce:
		                  "string" === typeof options.nonce ? options.nonce : void 0
		              });
		        } else null == options && Internals.d.M(href);
		    };
		    reactDom_development.preload = function (href, options) {
		      var encountered = "";
		      ("string" === typeof href && href) ||
		        (encountered +=
		          " The `href` argument encountered was " +
		          getValueDescriptorExpectingObjectForWarning(href) +
		          ".");
		      null == options || "object" !== typeof options
		        ? (encountered +=
		            " The `options` argument encountered was " +
		            getValueDescriptorExpectingObjectForWarning(options) +
		            ".")
		        : ("string" === typeof options.as && options.as) ||
		          (encountered +=
		            " The `as` option encountered was " +
		            getValueDescriptorExpectingObjectForWarning(options.as) +
		            ".");
		      encountered &&
		        console.error(
		          'ReactDOM.preload(): Expected two arguments, a non-empty `href` string and an `options` object with an `as` property valid for a `<link rel="preload" as="..." />` tag.%s',
		          encountered
		        );
		      if (
		        "string" === typeof href &&
		        "object" === typeof options &&
		        null !== options &&
		        "string" === typeof options.as
		      ) {
		        encountered = options.as;
		        var crossOrigin = getCrossOriginStringAs(
		          encountered,
		          options.crossOrigin
		        );
		        Internals.d.L(href, encountered, {
		          crossOrigin: crossOrigin,
		          integrity:
		            "string" === typeof options.integrity ? options.integrity : void 0,
		          nonce: "string" === typeof options.nonce ? options.nonce : void 0,
		          type: "string" === typeof options.type ? options.type : void 0,
		          fetchPriority:
		            "string" === typeof options.fetchPriority
		              ? options.fetchPriority
		              : void 0,
		          referrerPolicy:
		            "string" === typeof options.referrerPolicy
		              ? options.referrerPolicy
		              : void 0,
		          imageSrcSet:
		            "string" === typeof options.imageSrcSet
		              ? options.imageSrcSet
		              : void 0,
		          imageSizes:
		            "string" === typeof options.imageSizes
		              ? options.imageSizes
		              : void 0,
		          media: "string" === typeof options.media ? options.media : void 0
		        });
		      }
		    };
		    reactDom_development.preloadModule = function (href, options) {
		      var encountered = "";
		      ("string" === typeof href && href) ||
		        (encountered +=
		          " The `href` argument encountered was " +
		          getValueDescriptorExpectingObjectForWarning(href) +
		          ".");
		      void 0 !== options && "object" !== typeof options
		        ? (encountered +=
		            " The `options` argument encountered was " +
		            getValueDescriptorExpectingObjectForWarning(options) +
		            ".")
		        : options &&
		          "as" in options &&
		          "string" !== typeof options.as &&
		          (encountered +=
		            " The `as` option encountered was " +
		            getValueDescriptorExpectingObjectForWarning(options.as) +
		            ".");
		      encountered &&
		        console.error(
		          'ReactDOM.preloadModule(): Expected two arguments, a non-empty `href` string and, optionally, an `options` object with an `as` property valid for a `<link rel="modulepreload" as="..." />` tag.%s',
		          encountered
		        );
		      "string" === typeof href &&
		        (options
		          ? ((encountered = getCrossOriginStringAs(
		              options.as,
		              options.crossOrigin
		            )),
		            Internals.d.m(href, {
		              as:
		                "string" === typeof options.as && "script" !== options.as
		                  ? options.as
		                  : void 0,
		              crossOrigin: encountered,
		              integrity:
		                "string" === typeof options.integrity
		                  ? options.integrity
		                  : void 0
		            }))
		          : Internals.d.m(href));
		    };
		    reactDom_development.requestFormReset = function (form) {
		      Internals.d.r(form);
		    };
		    reactDom_development.unstable_batchedUpdates = function (fn, a) {
		      return fn(a);
		    };
		    reactDom_development.useFormState = function (action, initialState, permalink) {
		      return resolveDispatcher().useFormState(action, initialState, permalink);
		    };
		    reactDom_development.useFormStatus = function () {
		      return resolveDispatcher().useHostTransitionStatus();
		    };
		    reactDom_development.version = "19.2.4";
		    "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
		      "function" ===
		        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop &&
		      __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
		  })();
		return reactDom_development;
	}

	var hasRequiredReactDom;

	function requireReactDom () {
		if (hasRequiredReactDom) return reactDom.exports;
		hasRequiredReactDom = 1;

		function checkDCE() {
		  /* global __REACT_DEVTOOLS_GLOBAL_HOOK__ */
		  if (
		    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === 'undefined' ||
		    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== 'function'
		  ) {
		    return;
		  }
		  if (process.env.NODE_ENV !== 'production') {
		    // This branch is unreachable because this function is only called
		    // in production, but the condition is true only in development.
		    // Therefore if the branch is still here, dead code elimination wasn't
		    // properly applied.
		    // Don't change the message. React DevTools relies on it. Also make sure
		    // this message doesn't occur elsewhere in this function, or it will cause
		    // a false positive.
		    throw new Error('^_^');
		  }
		  try {
		    // Verify that the code above has been dead code eliminated (DCE'd).
		    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
		  } catch (err) {
		    // DevTools shouldn't crash React, no matter what.
		    // We should still report in case we break this code.
		    console.error(err);
		  }
		}

		if (process.env.NODE_ENV === 'production') {
		  // DCE check should happen before ReactDOM bundle executes so that
		  // DevTools can report bad minification during injection.
		  checkDCE();
		  reactDom.exports = requireReactDom_production();
		} else {
		  reactDom.exports = requireReactDom_development();
		}
		return reactDom.exports;
	}

	var reactDomExports = requireReactDom();
	var ReactDOM = /*@__PURE__*/getDefaultExportFromCjs(reactDomExports);

	var logo = "assets/CubeLogo_Square39cc0a0c0b2da76a.png";

	function Navbar() {
	  return /*#__PURE__*/React.createElement("nav", {
	    className: "navbar"
	  }, /*#__PURE__*/React.createElement("div", {
	    style: {
	      fontWeight: 'bold',
	      fontSize: '1.2em'
	    }
	  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("a", {
	    href: "https://inesdrebenstedt.github.io/aboutmepage",
	    target: "_blank",
	    rel: "noopener noreferrer"
	  }, /*#__PURE__*/React.createElement("img", {
	    className: "logo-image",
	    style: {
	      display: 'block',
	      marginTop: '1%',
	      marginLeft: '-1%',
	      maxWidth: '35%',
	      height: 'auto',
	      objectFit: 'contain'
	    },
	    src: logo,
	    alt: "logo"
	  })))), /*#__PURE__*/React.createElement("div", {
	    className: "nav-links"
	  }, /*#__PURE__*/React.createElement("a", {
	    href: "#home",
	    style: {
	      color: '#fff',
	      margin: '0 15px',
	      textDecoration: 'none'
	    }
	  }, "Startseite"), /*#__PURE__*/React.createElement("a", {
	    href: "#services",
	    style: {
	      color: '#fff',
	      margin: '0 15px',
	      textDecoration: 'none'
	    }
	  }, "Dienstleistungen"), /*#__PURE__*/React.createElement("a", {
	    href: "#about",
	    style: {
	      color: '#fff',
	      margin: '0 15px',
	      textDecoration: 'none'
	    }
	  }, "\xDCber mich"), /*#__PURE__*/React.createElement("a", {
	    href: "#contact",
	    style: {
	      color: '#fff',
	      margin: '0 15px',
	      textDecoration: 'none'
	    }
	  }, "Kontakt"), /*#__PURE__*/React.createElement("a", {
	    href: "#imprint",
	    style: {
	      color: '#fff',
	      margin: '0 15px',
	      textDecoration: 'none'
	    }
	  }, "Impressum")));
	}

	var DefaultContext = {
	  color: undefined,
	  size: undefined,
	  className: undefined,
	  style: undefined,
	  attr: undefined
	};
	var IconContext = React$1.createContext && /*#__PURE__*/React$1.createContext(DefaultContext);

	var _excluded = ["attr", "size", "title"];
	function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
	function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } } return target; }
	function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
	function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
	function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
	function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
	function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
	function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
	function Tree2Element(tree) {
	  return tree && tree.map((node, i) => /*#__PURE__*/React$1.createElement(node.tag, _objectSpread({
	    key: i
	  }, node.attr), Tree2Element(node.child)));
	}
	function GenIcon(data) {
	  return props => /*#__PURE__*/React$1.createElement(IconBase, _extends({
	    attr: _objectSpread({}, data.attr)
	  }, props), Tree2Element(data.child));
	}
	function IconBase(props) {
	  var elem = conf => {
	    var {
	        attr,
	        size,
	        title
	      } = props,
	      svgProps = _objectWithoutProperties(props, _excluded);
	    var computedSize = size || conf.size || "1em";
	    var className;
	    if (conf.className) className = conf.className;
	    if (props.className) className = (className ? className + " " : "") + props.className;
	    return /*#__PURE__*/React$1.createElement("svg", _extends({
	      stroke: "currentColor",
	      fill: "currentColor",
	      strokeWidth: "0"
	    }, conf.attr, attr, svgProps, {
	      className: className,
	      style: _objectSpread(_objectSpread({
	        color: props.color || conf.color
	      }, conf.style), props.style),
	      height: computedSize,
	      width: computedSize,
	      xmlns: "http://www.w3.org/2000/svg"
	    }), title && /*#__PURE__*/React$1.createElement("title", null, title), props.children);
	  };
	  return IconContext !== undefined ? /*#__PURE__*/React$1.createElement(IconContext.Consumer, null, conf => elem(conf)) : elem(DefaultContext);
	}

	// THIS FILE IS AUTO GENERATED
	function FaGithub (props) {
	  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 496 512"},"child":[{"tag":"path","attr":{"d":"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"},"child":[]}]})(props);
	}function FaLinkedin (props) {
	  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 448 512"},"child":[{"tag":"path","attr":{"d":"M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"},"child":[]}]})(props);
	}function FaEnvelope (props) {
	  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"},"child":[]}]})(props);
	}function FaPhone (props) {
	  return GenIcon({"tag":"svg","attr":{"viewBox":"0 0 512 512"},"child":[{"tag":"path","attr":{"d":"M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"},"child":[]}]})(props);
	}

	function Button({
	  onClick,
	  children,
	  type = 'button',
	  className = ''
	}) {
	  return /*#__PURE__*/React.createElement("button", {
	    type: type,
	    onClick: onClick,
	    className: `custom-button ${className}`
	  }, children);
	}

	function Home() {
	  return /*#__PURE__*/React$1.createElement("div", null, /*#__PURE__*/React$1.createElement("div", {
	    className: "home-section"
	  }, /*#__PURE__*/React$1.createElement("h1", null, "IT f\xFCr Sie!"), /*#__PURE__*/React$1.createElement("h2", null, "Digitalberatung Dr. Ines Drebenstedt"), /*#__PURE__*/React$1.createElement("br", null), /*#__PURE__*/React$1.createElement("h3", null, "Dienstleisterin f\xFCr"), " ", /*#__PURE__*/React$1.createElement("br", null), /*#__PURE__*/React$1.createElement("div", {
	    className: "link-to-services"
	  }, /*#__PURE__*/React$1.createElement("a", {
	    href: "#services",
	    style: {
	      color: '#fff',
	      margin: '0 15px',
	      textDecoration: 'none'
	    }
	  }, /*#__PURE__*/React$1.createElement(Button, {
	    type: "submit",
	    className: "services-button"
	  }, "Software, Planung, Umsetzung, Einrichtung, Handy & Computer"))), /*#__PURE__*/React$1.createElement("br", null), /*#__PURE__*/React$1.createElement("p", {
	    className: "phone-paragraph"
	  }, /*#__PURE__*/React$1.createElement(FaPhone, {
	    className: "fa-icon phone-icon"
	  }), "015203475071"), /*#__PURE__*/React$1.createElement("p", {
	    className: "email-paragraph"
	  }, /*#__PURE__*/React$1.createElement(FaEnvelope, {
	    className: "fa-icon mail-icon"
	  }), "drebenstedt.it.services@gmail.com"), /*#__PURE__*/React$1.createElement("div", null, /*#__PURE__*/React$1.createElement("a", {
	    href: "#contact",
	    style: {
	      color: '#fff',
	      margin: '0 15px',
	      textDecoration: 'none'
	    }
	  }, /*#__PURE__*/React$1.createElement(Button, {
	    type: "submit",
	    className: "go-to-contact-button"
	  }, "Zum Kontaktformular")))));
	}

	function Services() {
	  return /*#__PURE__*/React.createElement("div", {
	    className: "services-page"
	  }, /*#__PURE__*/React.createElement("h2", null, "Meine Leistungen umfassen:"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("ul", {
	    className: "services-list"
	  }, /*#__PURE__*/React.createElement("li", null, "Fullstack-Softwareentwicklung"), /*#__PURE__*/React.createElement("li", null, "Planung und Durchf\xFChrung von Implementierungsl\xF6sungen"), /*#__PURE__*/React.createElement("li", null, "Analyse, Dokumentation, Pr\xE4sentationen und Reporting"), /*#__PURE__*/React.createElement("li", null, "Legacy Maintenance und Erneuerung"), /*#__PURE__*/React.createElement("li", null, "Requirements Engineering und UX Beratung"), /*#__PURE__*/React.createElement("li", null, "Datensichere KI-Nutzung und -Implementierung"), /*#__PURE__*/React.createElement("li", null, "Automatisierung & Strukturen schaffen, wo vorher manuelles Chaos herrschte"), /*#__PURE__*/React.createElement("li", null, "Zielgruppengerecht Orientierung geben im Dschungel der Fachbegriffe"), /*#__PURE__*/React.createElement("li", null, "Beratung zu Datenschutz und Datensicherheit"), /*#__PURE__*/React.createElement("li", null, "Vermittlung digitaler Kompetenzen"), /*#__PURE__*/React.createElement("li", null, "Schulungen, Workshops, Know-How f\xFCr einen sicheren Umgang mit digitalen Formaten"), /*#__PURE__*/React.createElement("li", null, "Operative Kenntnisse zur Datenverwaltung"), /*#__PURE__*/React.createElement("li", null, "Virenscan und Unterbindung betr\xFCgerischer Aktivit\xE4ten"), /*#__PURE__*/React.createElement("li", null, "Datenrettung und Backup-L\xF6sungen"), /*#__PURE__*/React.createElement("li", null, "Installation und Einrichtung von Betriebssystemen"), /*#__PURE__*/React.createElement("li", null, "Netzwerk-Setup und -Fehlerbehebung"), /*#__PURE__*/React.createElement("li", null, "Software-Installation und -Updates"), /*#__PURE__*/React.createElement("li", null, "Individuelle IT-Beratung und Support"), /*#__PURE__*/React.createElement("li", null, "Digitale Assistenz im Alltag")));
	}

	var MyFace = "assets/MyFacec9c09bec0c572c4a.png";

	function About() {
	  return /*#__PURE__*/React.createElement("section", {
	    id: "about",
	    className: "about-me-section"
	  }, /*#__PURE__*/React.createElement("h2", null, "\xDCber mich:"), /*#__PURE__*/React.createElement("div", {
	    style: {
	      fontWeight: 'bold',
	      fontSize: '1.2em',
	      display: 'flex',
	      justifyContent: 'center'
	    }
	  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("a", {
	    href: "https://inesdrebenstedt.github.io/aboutmepage",
	    target: "_blank",
	    rel: "noopener noreferrer"
	  }, /*#__PURE__*/React.createElement("img", {
	    style: {
	      marginTop: '',
	      marginLeft: '20px',
	      maxWidth: '35%',
	      height: 'auto',
	      objectFit: 'contain'
	    },
	    src: MyFace,
	    alt: "logo"
	  })))), /*#__PURE__*/React.createElement("div", {
	    className: "self-description"
	  }, "Hallo und herzlich Willkommen auf meiner Seite.", /*#__PURE__*/React.createElement("br", null), "Mit meinen 20 Jahren Berufserfahrung verhelfe ich meinen Kunden in den Bereichen ", /*#__PURE__*/React.createElement("br", null), "Entwicklung, Optimierung und Coaching zu nachhaltigen L\xF6sungen und bringe Mehrwert durch Methodik und Wissensvermittlung."), /*#__PURE__*/React.createElement("div", null, "Ich habe meinen Spa\xDF daran, neue Technologien zu erlernen, Probleme zu beheben und Ideen in funktionierende L\xF6sungen umzusetzen.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
	    style: {
	      fontWeight: 'bold'
	    }
	  }, "F\xFCr ein Problem in der digitalen Welt gibt es meistens mehr als eine L\xF6sung.", /*#__PURE__*/React.createElement("br", null), "Lassen Sie uns zusammen herausfinden, welcher L\xF6sungsweg f\xFCr Sie der passende ist."), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", {
	    className: "go-to-contact"
	  }, /*#__PURE__*/React.createElement("a", {
	    href: "#contact",
	    style: {
	      color: '#fff',
	      margin: '0 15px',
	      textDecoration: 'none'
	    }
	  }, /*#__PURE__*/React.createElement(Button, {
	    type: "submit",
	    className: "go-to-contact-button"
	  }, "Zum Kontaktformular"))), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("div", {
	    className: "icon-section"
	  }, /*#__PURE__*/React.createElement("a", {
	    target: "_blank",
	    rel: "noreferrer",
	    href: "https://www.linkedin.com/in/idrebenstedt/",
	    className: "icon-space"
	  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(FaLinkedin, {
	    size: 40
	  }))), /*#__PURE__*/React.createElement("a", {
	    target: "_blank",
	    rel: "noreferrer",
	    href: "https://github.com/inesdrebenstedt",
	    className: "icon-space"
	  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(FaGithub, {
	    size: 40
	  }))))));
	}

	const Contact = () => {
	  const [isMailSent, setIsMailSent] = reactExports.useState(false);
	  const refForm = reactExports.useRef();
	  const submitContactForm = async data => {
	    const response = await fetch('http://localhost:3001/api/contact', {
	      method: 'POST',
	      headers: {
	        'Content-Type': 'application/json'
	      },
	      body: JSON.stringify(data)
	    });
	    return response.json();
	  };
	  const sendEmail = e => {
	    e.preventDefault();
	    const formData = new FormData(e.target);
	    const payload = {
	      name: formData.get('from_name'),
	      subject: formData.get('subjectField'),
	      email: formData.get('sender_email'),
	      message: formData.get('message')
	    };
	    submitContactForm(payload);
	    setIsMailSent(true);
	    e.target.reset();
	  };
	  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
	    id: "contact"
	  }, /*#__PURE__*/React.createElement("div", {
	    className: "container contact-page"
	  }, /*#__PURE__*/React.createElement("div", {
	    className: "text-zone"
	  }, /*#__PURE__*/React.createElement("h1", null, "Kontakt"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("p", null, "Ihre Anfrage wird schnellstm\xF6glich beantwortet."), !isMailSent && /*#__PURE__*/React.createElement("div", {
	    className: "contact-form"
	  }, /*#__PURE__*/React.createElement("form", {
	    ref: refForm,
	    onSubmit: sendEmail
	  }, /*#__PURE__*/React.createElement("div", {
	    className: "form-group"
	  }, /*#__PURE__*/React.createElement("label", null), /*#__PURE__*/React.createElement("input", {
	    type: "text",
	    name: "from_name",
	    placeholder: "Ihr Name",
	    required: true
	  })), /*#__PURE__*/React.createElement("div", {
	    className: "form-group"
	  }, /*#__PURE__*/React.createElement("label", null), /*#__PURE__*/React.createElement("input", {
	    type: "email",
	    name: "sender_email",
	    placeholder: "Ihre E-Mail-Adresse",
	    required: true
	  })), /*#__PURE__*/React.createElement("div", {
	    className: "form-group"
	  }, /*#__PURE__*/React.createElement("label", null), /*#__PURE__*/React.createElement("input", {
	    type: "text",
	    name: "subjectField",
	    placeholder: "Betreff Ihrer Nachricht",
	    required: true
	  })), /*#__PURE__*/React.createElement("div", {
	    className: "form-group"
	  }, /*#__PURE__*/React.createElement("label", null), /*#__PURE__*/React.createElement("textarea", {
	    name: "message",
	    placeholder: "Ihre Nachricht",
	    required: true
	  })), /*#__PURE__*/React.createElement(Button, {
	    type: "submit",
	    className: "submit-btn"
	  }, "Nachricht senden"))), isMailSent && /*#__PURE__*/React.createElement("div", {
	    className: "after-contact-form"
	  }, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("p", {
	    style: {
	      color: "rgb(0, 0, 0)",
	      fontSize: '24px'
	    }
	  }, "Ihre Nachricht wurde gesendet!"), /*#__PURE__*/React.createElement("input", {
	    type: "button",
	    className: "flat-button",
	    value: "Zur\xFCck zum Kontaktformular",
	    onClick: () => setIsMailSent(false)
	  }))))));
	};

	function Imprint() {
	  return /*#__PURE__*/React.createElement("div", {
	    className: "imprint-page"
	  }, /*#__PURE__*/React.createElement("h1", null, "Impressum"), /*#__PURE__*/React.createElement("p", null, "Angaben gem\xE4\xDF \xA7 5 TMG:"), /*#__PURE__*/React.createElement("p", null, "Dr. Ines Drebenstedt", /*#__PURE__*/React.createElement("br", null), "Innsbrucker Str. 22", /*#__PURE__*/React.createElement("br", null), "63073 Offenbach am Main", /*#__PURE__*/React.createElement("br", null)), /*#__PURE__*/React.createElement("p", null, "Kontakt:", /*#__PURE__*/React.createElement("br", null), "Telefon: 01234-56789", /*#__PURE__*/React.createElement("br", null), "E-Mail: max.mustermann@example.com ", /*#__PURE__*/React.createElement("br", null)), /*#__PURE__*/React.createElement("p", null, "Verantwortlich f\xFCr den Inhalt nach \xA7 55 Abs. 2 RStV:", /*#__PURE__*/React.createElement("br", null), "Dr. Ines Drebenstedt", /*#__PURE__*/React.createElement("br", null), "Innsbrucker Str. 22", /*#__PURE__*/React.createElement("br", null), "63073 Offenbach am Main", /*#__PURE__*/React.createElement("br", null)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("h1", null, "Datenschutzerkl\xE4rung")), /*#__PURE__*/React.createElement("div", {
	    className: "data-protection"
	  }, /*#__PURE__*/React.createElement("div", null, "Die Verarbeitung personenbezogener Daten erfolgt gem\xE4\xDF der Datenschutz-Grundverordnung (DSGVO) und den geltenden nationalen Datenschutzbestimmungen.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("h4", null, "F\xFCr die Datenverarbeitung auf dieser Webseite ist verantwortlich (Datenschutzbeauftragte):"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), "Dr. Ines Drebenstedt", /*#__PURE__*/React.createElement("br", null), "Innsbrucker Str. 22", /*#__PURE__*/React.createElement("br", null), "63073 Offenbach am Main", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("h4", null, "Kontaktdaten des Seitenbetreibers & der Datenschutzbeauftragten:"), /*#__PURE__*/React.createElement("br", null), "Telefon: 015203475071", /*#__PURE__*/React.createElement("br", null), "E-Mail: drebenstedt.it.services@gmail.com", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), "Die Zwecke, f\xFCr die Daten auf dieser Webseite verarbeitet werden:", /*#__PURE__*/React.createElement("br", null), "Zurverf\xFCgungstellung der angebotenen Dienstleistungen, des Onlineangebotes, sowie seiner Funktionen und Inhalte.", /*#__PURE__*/React.createElement("br", null), "Korrespondenz mit Nutzern zum Zwecke der Vertragsabwicklung und Beantwortung von Anfragen.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), "Ihre Daten werden im Zuge der Vertragserf\xFCllung an Dritte weitergegeben, wenn dies zur Erf\xFCllung des Vertrages notwendig ist oder im Falle von Rechtsstreitigkeiten an unsere Rechtsvertretung bzw. das zust\xE4ndige Gericht.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), "Die Absicht, Ihre Daten ins Ausland zu \xFCbertragen besteht nicht.", /*#__PURE__*/React.createElement("br", null)), /*#__PURE__*/React.createElement("div", {
	    className: "data-protection user-rights"
	  }, /*#__PURE__*/React.createElement("h3", null, "Welche Rechte stehen Ihnen zu, wenn ich Ihre Daten verarbeite?"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "Recht auf Auskunft"), /*#__PURE__*/React.createElement("li", null, "Recht auf Berichtigung"), /*#__PURE__*/React.createElement("li", null, "Recht auf L\xF6schung"), /*#__PURE__*/React.createElement("li", null, "Recht auf Einschr\xE4nkung der Verarbeitung"), /*#__PURE__*/React.createElement("li", null, "Recht auf Daten\xFCbertragbarkeit"), /*#__PURE__*/React.createElement("li", null, "Widerspruchsrecht"), /*#__PURE__*/React.createElement("li", null, "Recht auf Widerruf der Einwilligung"), /*#__PURE__*/React.createElement("li", null, "Beschwerderecht bei der Aufsichtsbeh\xF6rde"))), /*#__PURE__*/React.createElement("h4", null, " Die Dauer der Speicherung Ihrer Daten erfolgt nach DSGVO (Art. 5 Abs. 1 lit. e) f\xFCr folgende Zwecke:"), /*#__PURE__*/React.createElement("ol", null, /*#__PURE__*/React.createElement("li", null, "Vertragserf\xFCllung / Gesch\xE4ftsbeziehung "), /*#__PURE__*/React.createElement("ul", {
	    className: "sub-list"
	  }, /*#__PURE__*/React.createElement("li", null, "Daten werden solange gespeichert, wie der Vertrag aktiv ist."), /*#__PURE__*/React.createElement("li", null, "Beispiel: Kundendaten f\xFCr Lieferungen, Rechnungen etc.")), /*#__PURE__*/React.createElement("li", null, "Aufbewahrungspflichten nach Handels- und Steuerrecht nach \xA7 257 HGB, \xA7 147 AO"), /*#__PURE__*/React.createElement("ul", {
	    className: "sub-list"
	  }, /*#__PURE__*/React.createElement("li", null, "10 Jahre f\xFCr Buchungsbelege, Rechnungen, Gesch\xE4ftskorrespondenz"), /*#__PURE__*/React.createElement("li", null, "6 Jahre f\xFCr empfangene Handelsbriefe")), /*#__PURE__*/React.createElement("li", null, "Rechtliche Anspr\xFCche / Gew\xE4hrleistung bsetehen f\xFCr"), /*#__PURE__*/React.createElement("ul", {
	    className: "sub-list"
	  }, /*#__PURE__*/React.createElement("li", null, "die Vertragserf\xFCllung"), /*#__PURE__*/React.createElement("li", null, "2 Jahre lang f\xFCr M\xE4ngel, fehlerhafte Abrechnung"), /*#__PURE__*/React.createElement("li", null, "Steuer-/Buchhaltungspflichten"), /*#__PURE__*/React.createElement("li", null, "Marketing / Newsletter, solange Einwilligung besteht oder bis Widerruf \u2192 maximal notwendig f\xFCr den Zweck.")), /*#__PURE__*/React.createElement("li", null, "Aufbewahrungspflichten nach Handels- und Steuerrecht "), /*#__PURE__*/React.createElement("ul", {
	    className: "sub-list"
	  }, /*#__PURE__*/React.createElement("li", null, "10 Jahre f\xFCr Buchungsbelege, Rechnungen, Gesch\xE4ftskorrespondenz"), /*#__PURE__*/React.createElement("li", null, "6 Jahre f\xFCr empfangene Handelsbriefe")), "Einwilligung Wenn die Daten nur auf Basis einer Einwilligung gespeichert werden, endet die Speicherung, sobald die Einwilligung widerrufen wird.")));
	}

	function Footer() {
	  const this_year = new Date().toLocaleString("de-DE", {
	    timeZone: "Europe/Berlin",
	    year: "numeric"
	  });
	  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
	    className: "footer-text"
	  }, /*#__PURE__*/React.createElement("hr", {
	    style: {
	      border: 'none',
	      borderTop: '2px solid black'
	    }
	  }), "\xA9 ", this_year, "  Dr. Ines Drebenstedt"));
	}

	function App() {
	  return /*#__PURE__*/React.createElement("div", {
	    className: "App"
	  }, /*#__PURE__*/React.createElement(Navbar, null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("section", {
	    id: "home",
	    className: "home-section"
	  }, /*#__PURE__*/React.createElement(Home, null)), /*#__PURE__*/React.createElement("section", {
	    id: "services",
	    className: "section"
	  }, /*#__PURE__*/React.createElement(Services, null)), /*#__PURE__*/React.createElement("section", {
	    id: "about",
	    className: "section"
	  }, /*#__PURE__*/React.createElement(About, null)), /*#__PURE__*/React.createElement("section", {
	    id: "contact",
	    className: "section"
	  }, /*#__PURE__*/React.createElement(Contact, null)), /*#__PURE__*/React.createElement("section", {
	    id: "imprint",
	    className: "section"
	  }, /*#__PURE__*/React.createElement(Imprint, null)), /*#__PURE__*/React.createElement(Footer, null));
	}

	ReactDOM.render(/*#__PURE__*/React$1.createElement(App, null), document.getElementById('root'));

})();
