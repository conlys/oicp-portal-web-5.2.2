/**
        * plot3D
        * version: v1.0.6
        * date: 2025-03-27
        */
!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):(e="undefined"!=typeof globalThis?globalThis:e||self).Plot3D=t()}(this,(function(){"use strict";function _arrayLikeToArray(e,t){(null==t||t>e.length)&&(t=e.length);for(var i=0,r=Array(t);i<t;i++)r[i]=e[i];return r}function _callSuper(e,t,i){return t=_getPrototypeOf(t),function _possibleConstructorReturn(e,t){if(t&&("object"==typeof t||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return function _assertThisInitialized(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(e)}(e,_isNativeReflectConstruct()?Reflect.construct(t,i||[],_getPrototypeOf(e).constructor):t.apply(e,i))}function _classCallCheck(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function _construct(e,t,i){if(_isNativeReflectConstruct())return Reflect.construct.apply(null,arguments);var r=[null];r.push.apply(r,t);var n=new(e.bind.apply(e,r));return i&&_setPrototypeOf(n,i.prototype),n}function _defineProperties(e,t){for(var i=0;i<t.length;i++){var r=t[i];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,_toPropertyKey(r.key),r)}}function _createClass(e,t,i){return t&&_defineProperties(e.prototype,t),i&&_defineProperties(e,i),Object.defineProperty(e,"prototype",{writable:!1}),e}function _createForOfIteratorHelper(e,t){var i="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(!i){if(Array.isArray(e)||(i=_unsupportedIterableToArray(e))||t&&e&&"number"==typeof e.length){i&&(e=i);var r=0,F=function(){};return{s:F,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(e){throw e},f:F}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var n,o=!0,s=!1;return{s:function(){i=i.call(e)},n:function(){var e=i.next();return o=e.done,e},e:function(e){s=!0,n=e},f:function(){try{o||null==i.return||i.return()}finally{if(s)throw n}}}}function _defineProperty(e,t,i){return(t=_toPropertyKey(t))in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}function _get(){return _get="undefined"!=typeof Reflect&&Reflect.get?Reflect.get.bind():function(e,t,i){var r=function _superPropBase(e,t){for(;!{}.hasOwnProperty.call(e,t)&&null!==(e=_getPrototypeOf(e)););return e}(e,t);if(r){var n=Object.getOwnPropertyDescriptor(r,t);return n.get?n.get.call(arguments.length<3?e:i):n.value}},_get.apply(null,arguments)}function _getPrototypeOf(e){return _getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},_getPrototypeOf(e)}function _inherits(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&_setPrototypeOf(e,t)}function _isNativeReflectConstruct(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return(_isNativeReflectConstruct=function(){return!!e})()}function _setPrototypeOf(e,t){return _setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},_setPrototypeOf(e,t)}function _superPropGet(e,t,i,r){var n=_get(_getPrototypeOf(1&r?e.prototype:e),t,i);return 2&r&&"function"==typeof n?function(e){return n.apply(i,e)}:n}function _toConsumableArray(e){return function _arrayWithoutHoles(e){if(Array.isArray(e))return _arrayLikeToArray(e)}(e)||function _iterableToArray(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||_unsupportedIterableToArray(e)||function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function _toPropertyKey(e){var t=function _toPrimitive(e,t){if("object"!=typeof e||!e)return e;var i=e[Symbol.toPrimitive];if(void 0!==i){var r=i.call(e,t||"default");if("object"!=typeof r)return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==typeof t?t:t+""}function _typeof(e){return _typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},_typeof(e)}function _unsupportedIterableToArray(e,t){if(e){if("string"==typeof e)return _arrayLikeToArray(e,t);var i={}.toString.call(e).slice(8,-1);return"Object"===i&&e.constructor&&(i=e.constructor.name),"Map"===i||"Set"===i?Array.from(e):"Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?_arrayLikeToArray(e,t):void 0}}
/**
   * @module helpers
   */
/**
   * Earth Radius used with the Harvesine formula and approximates using a spherical (non-ellipsoid) Earth.
   *
   * @memberof helpers
   * @type {number}
   */var e=6371008.8,t={centimeters:637100880,centimetres:637100880,degrees:57.22891354143274,feet:20902260.511392,inches:39.37*e,kilometers:6371.0088,kilometres:6371.0088,meters:e,metres:e,miles:3958.761333810546,millimeters:6371008800,millimetres:6371008800,nauticalmiles:e/1852,radians:1,yards:6967335.223679999};
/**
   * Unit of measurement factors using a spherical (non-ellipsoid) earth radius.
   *
   * @memberof helpers
   * @type {Object}
   */
/**
   * Wraps a GeoJSON {@link Geometry} in a GeoJSON {@link Feature}.
   *
   * @name feature
   * @param {Geometry} geometry input geometry
   * @param {Object} [properties={}] an Object of key-value pairs to add as properties
   * @param {Object} [options={}] Optional Parameters
   * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
   * @param {string|number} [options.id] Identifier associated with the Feature
   * @returns {Feature} a GeoJSON Feature
   * @example
   * var geometry = {
   *   "type": "Point",
   *   "coordinates": [110, 50]
   * };
   *
   * var feature = turf.feature(geometry);
   *
   * //=feature
   */
function feature(e,t,i){void 0===i&&(i={});var r={type:"Feature"};return(0===i.id||i.id)&&(r.id=i.id),i.bbox&&(r.bbox=i.bbox),r.properties=t||{},r.geometry=e,r}
/**
   * Creates a {@link Point} {@link Feature} from a Position.
   *
   * @name point
   * @param {Array<number>} coordinates longitude, latitude position (each in decimal degrees)
   * @param {Object} [properties={}] an Object of key-value pairs to add as properties
   * @param {Object} [options={}] Optional Parameters
   * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
   * @param {string|number} [options.id] Identifier associated with the Feature
   * @returns {Feature<Point>} a Point feature
   * @example
   * var point = turf.point([-75.343, 39.984]);
   *
   * //=point
   */function point(e,t,i){if(void 0===i&&(i={}),!e)throw new Error("coordinates is required");if(!Array.isArray(e))throw new Error("coordinates must be an Array");if(e.length<2)throw new Error("coordinates must be at least 2 numbers long");if(!isNumber(e[0])||!isNumber(e[1]))throw new Error("coordinates must contain numbers");return feature({type:"Point",coordinates:e},t,i)}
/**
   * Creates a {@link Polygon} {@link Feature} from an Array of LinearRings.
   *
   * @name polygon
   * @param {Array<Array<Array<number>>>} coordinates an array of LinearRings
   * @param {Object} [properties={}] an Object of key-value pairs to add as properties
   * @param {Object} [options={}] Optional Parameters
   * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
   * @param {string|number} [options.id] Identifier associated with the Feature
   * @returns {Feature<Polygon>} Polygon Feature
   * @example
   * var polygon = turf.polygon([[[-5, 52], [-4, 56], [-2, 51], [-7, 54], [-5, 52]]], { name: 'poly1' });
   *
   * //=polygon
   */function polygon(e,t,i){void 0===i&&(i={});for(var r=0,n=e;r<n.length;r++){var o=n[r];if(o.length<4)throw new Error("Each LinearRing of a Polygon must have 4 or more Positions.");for(var s=0;s<o[o.length-1].length;s++)
// Check if first point of Polygon contains two numbers
if(o[o.length-1][s]!==o[0][s])throw new Error("First and last Position are not equivalent.")}return feature({type:"Polygon",coordinates:e},t,i)}
/**
   * Creates a {@link LineString} {@link Feature} from an Array of Positions.
   *
   * @name lineString
   * @param {Array<Array<number>>} coordinates an array of Positions
   * @param {Object} [properties={}] an Object of key-value pairs to add as properties
   * @param {Object} [options={}] Optional Parameters
   * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
   * @param {string|number} [options.id] Identifier associated with the Feature
   * @returns {Feature<LineString>} LineString Feature
   * @example
   * var linestring1 = turf.lineString([[-24, 63], [-23, 60], [-25, 65], [-20, 69]], {name: 'line 1'});
   * var linestring2 = turf.lineString([[-14, 43], [-13, 40], [-15, 45], [-10, 49]], {name: 'line 2'});
   *
   * //=linestring1
   * //=linestring2
   */function lineString(e,t,i){if(void 0===i&&(i={}),e.length<2)throw new Error("coordinates must be an array of two or more positions");return feature({type:"LineString",coordinates:e},t,i)}
/**
   * Takes one or more {@link Feature|Features} and creates a {@link FeatureCollection}.
   *
   * @name featureCollection
   * @param {Feature[]} features input features
   * @param {Object} [options={}] Optional Parameters
   * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
   * @param {string|number} [options.id] Identifier associated with the Feature
   * @returns {FeatureCollection} FeatureCollection of Features
   * @example
   * var locationA = turf.point([-75.343, 39.984], {name: 'Location A'});
   * var locationB = turf.point([-75.833, 39.284], {name: 'Location B'});
   * var locationC = turf.point([-75.534, 39.123], {name: 'Location C'});
   *
   * var collection = turf.featureCollection([
   *   locationA,
   *   locationB,
   *   locationC
   * ]);
   *
   * //=collection
   */function featureCollection$1(e,t){void 0===t&&(t={});var i={type:"FeatureCollection"};return t.id&&(i.id=t.id),t.bbox&&(i.bbox=t.bbox),i.features=e,i}
/**
   * Convert a distance measurement (assuming a spherical Earth) from radians to a more friendly unit.
   * Valid units: miles, nauticalmiles, inches, yards, meters, metres, kilometers, centimeters, feet
   *
   * @name radiansToLength
   * @param {number} radians in radians across the sphere
   * @param {string} [units="kilometers"] can be degrees, radians, miles, inches, yards, metres,
   * meters, kilometres, kilometers.
   * @returns {number} distance
   */
/**
   * Converts an angle in degrees to radians
   *
   * @name degreesToRadians
   * @param {number} degrees angle between 0 and 360 degrees
   * @returns {number} angle in radians
   */
function degreesToRadians(e){return e%360*Math.PI/180}
/**
   * Converts a length to the requested unit.
   * Valid units: miles, nauticalmiles, inches, yards, meters, metres, kilometers, centimeters, feet
   *
   * @param {number} length to be converted
   * @param {Units} [originalUnit="kilometers"] of the length
   * @param {Units} [finalUnit="kilometers"] returned unit
   * @returns {number} the converted length
   */function convertLength(e,i,r){if(void 0===i&&(i="kilometers"),void 0===r&&(r="kilometers"),!(e>=0))throw new Error("length must be a positive number");return function radiansToLength(e,i){void 0===i&&(i="kilometers");var r=t[i];if(!r)throw new Error(i+" units is invalid");return e*r}
/**
   * Convert a distance measurement (assuming a spherical Earth) from a real-world unit into radians
   * Valid units: miles, nauticalmiles, inches, yards, meters, metres, kilometers, centimeters, feet
   *
   * @name lengthToRadians
   * @param {number} distance in real units
   * @param {string} [units="kilometers"] can be degrees, radians, miles, inches, yards, metres,
   * meters, kilometres, kilometers.
   * @returns {number} radians
   */(function lengthToRadians(e,i){void 0===i&&(i="kilometers");var r=t[i];if(!r)throw new Error(i+" units is invalid");return e/r}
/**
   * Converts an angle in radians to degrees
   *
   * @name radiansToDegrees
   * @param {number} radians angle in radians
   * @returns {number} degrees between 0 and 360 degrees
   */(e,i),r)}
/**
   * isNumber
   *
   * @param {*} num Number to validate
   * @returns {boolean} true/false
   * @example
   * turf.isNumber(123)
   * //=true
   * turf.isNumber('foo')
   * //=false
   */function isNumber(e){return!isNaN(e)&&null!==e&&!Array.isArray(e)}
/**
   * isObject
   *
   * @param {*} input variable to validate
   * @returns {boolean} true/false
   * @example
   * turf.isObject({elevation: 10})
   * //=true
   * turf.isObject('foo')
   * //=false
   */
// modified from http://jsfiddle.net/justin_c_rounds/Gd2S2/light/
function lineIntersects(e,t,i,r,n,o,s,l){
// if the lines intersect, the result contains the x and y of the
// intersection (treating the lines as infinite) and booleans for whether
// line segment 1 or line segment 2 contain the point
var h,u,p,c,d={x:null,y:null,onLine1:!1,onLine2:!1};return 0===(h=(l-o)*(i-e)-(s-n)*(r-t))?null!==d.x&&null!==d.y&&d:(c=(i-e)*(u=t-o)-(r-t)*(p=e-n),u=((s-n)*u-(l-o)*p)/h,p=c/h,
// if we cast these lines infinitely in both directions, they intersect here:
d.x=e+u*(i-e),d.y=t+u*(r-t),
// if line1 is a segment and line2 is infinite, they intersect if:
u>=0&&u<=1&&(d.onLine1=!0),
// if line2 is a segment and line1 is infinite, they intersect if:
p>=0&&p<=1&&(d.onLine2=!0),
// if line1 and line2 are segments, they intersect if both of the above are true
!(!d.onLine1||!d.onLine2)&&[d.x,d.y])}
/**
   * Unwrap a coordinate from a Point Feature, Geometry or a single coordinate.
   *
   * @name getCoord
   * @param {Array<number>|Geometry<Point>|Feature<Point>} coord GeoJSON Point or an Array of numbers
   * @returns {Array<number>} coordinates
   * @example
   * var pt = turf.point([10, 10]);
   *
   * var coord = turf.getCoord(pt);
   * //= [10, 10]
   */function getCoord(e){if(!e)throw new Error("coord is required");if(!Array.isArray(e)){if("Feature"===e.type&&null!==e.geometry&&"Point"===e.geometry.type)return e.geometry.coordinates;if("Point"===e.type)return e.coordinates}if(Array.isArray(e)&&e.length>=2&&!Array.isArray(e[0])&&!Array.isArray(e[1]))return e;throw new Error("coord must be GeoJSON Point or an Array of numbers")}
/**
   * Unwrap coordinates from a Feature, Geometry Object or an Array
   *
   * @name getCoords
   * @param {Array<any>|Geometry|Feature} coords Feature, Geometry Object or an Array
   * @returns {Array<any>} coordinates
   * @example
   * var poly = turf.polygon([[[119.32, -8.7], [119.55, -8.69], [119.51, -8.54], [119.32, -8.7]]]);
   *
   * var coords = turf.getCoords(poly);
   * //= [[[119.32, -8.7], [119.55, -8.69], [119.51, -8.54], [119.32, -8.7]]]
   */function getCoords(e){if(Array.isArray(e))return e;
// Feature
if("Feature"===e.type){if(null!==e.geometry)return e.geometry.coordinates}else
// Geometry
if(e.coordinates)return e.coordinates;throw new Error("coords must be GeoJSON Feature, Geometry Object or an Array")}
/**
   * Takes a ring and return true or false whether or not the ring is clockwise or counter-clockwise.
   *
   * @name booleanClockwise
   * @param {Feature<LineString>|LineString|Array<Array<number>>} line to be evaluated
   * @returns {boolean} true/false
   * @example
   * var clockwiseRing = turf.lineString([[0,0],[1,1],[1,0],[0,0]]);
   * var counterClockwiseRing = turf.lineString([[0,0],[1,0],[1,1],[0,0]]);
   *
   * turf.booleanClockwise(clockwiseRing)
   * //=true
   * turf.booleanClockwise(counterClockwiseRing)
   * //=false
   */var i="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{};function getDefaultExportFromCjs(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}function getAugmentedNamespace(e){if(e.__esModule)return e;var t=e.default;if("function"==typeof t){var i=function a(){if(this instanceof a){var e=[null];return e.push.apply(e,arguments),new(Function.bind.apply(t,e))}return t.apply(this,arguments)};i.prototype=t.prototype}else i={};return Object.defineProperty(i,"__esModule",{value:!0}),Object.keys(e).forEach((function(t){var r=Object.getOwnPropertyDescriptor(e,t);Object.defineProperty(i,t,r.get?r:{enumerable:!0,get:function(){return e[t]}})})),i}
/**
   * Takes an array of LinearRings and optionally an {@link Object} with properties and returns a GeoJSON {@link Polygon} feature.
   *
   * @module turf/polygon
   * @category helper
   * @param {Array<Array<Number>>} rings an array of LinearRings
   * @param {Object} properties an optional properties object
   * @return {Polygon} a Polygon feature
   * @throws {Error} throw an error if a LinearRing of the polygon has too few positions
   * or if a LinearRing of the Polygon does not have matching Positions at the
   * beginning & end.
   * @example
   * var polygon = turf.polygon([[
   *  [-2.275543, 53.464547],
   *  [-2.275543, 53.489271],
   *  [-2.215118, 53.489271],
   *  [-2.215118, 53.464547],
   *  [-2.275543, 53.464547]
   * ]], { name: 'poly1', population: 400});
   *
   * //=polygon
   */var turfPolygon=function(e,t){if(null===e)throw new Error("No coordinates passed");for(var i=0;i<e.length;i++)for(var r=e[i],n=0;n<r[r.length-1].length;n++){if(r.length<4)throw new Error("Each LinearRing of a Polygon must have 4 or more Positions.");if(r[r.length-1][n]!==r[0][n])throw new Error("First and last Position are not equivalent.")}var o={type:"Feature",geometry:{type:"Polygon",coordinates:e},properties:t};return o.properties||(o.properties={}),o},r=getDefaultExportFromCjs(turfPolygon),n=getDefaultExportFromCjs((function(e,t){if(!e)throw new Error("No coordinates passed");return{type:"Feature",geometry:{type:"LineString",coordinates:e},properties:t||{}}}));function defined(e){return null!=e}
/**
   * Given a destination object and optionally many source objects,
   * copy all properties from the source objects into the destination.
   * The last source object given overrides properties from previous
   * source objects.
   *
   * @param dest destination object
   * @param sources sources from which properties are pulled
   * @private
   */function extend$1(e){for(var t=arguments.length,i=new Array(t>1?t-1:0),r=1;r<t;r++)i[r-1]=arguments[r];for(var n=0,o=i;n<o.length;n++){var s=o[n];for(var l in s)e[l]=s[l]}return e}
/**
   * 获取一个唯一id
   *
   * @return {string}
   */function getUID$1(){return function b(e){return e?(e^16*Math.random()>>e/4).toString(16):
//$FlowFixMe: Flow doesn't like the implied array literal conversion here
([1e7]+-[1e3]+-4e3+-8e3+-1e11).replace(/[018]/g,b)}()}
/**
   * Return a random UUID (v4). Taken from: https://gist.github.com/jed/982883
   * @private
   */
/**
   * 浅拷贝
   * @param input
   * @return {{}|*}
   */
function shallowCopy(e){if(Array.isArray(e))return e.slice(0);if("object"===_typeof(e)&&e){var t={};for(var i in e)t[i]=e[i];return t}return e}
/**
   * Deeply clones two objects.
   *
   * @private
   */function clone$1(e){return Array.isArray(e)?e.map(clone$1):"object"===_typeof(e)&&e?
/**
   * Create an object by mapping all the values of an existing object while
   * preserving their keys.
   *
   * @private
   */
function mapObject(e,t,i){var r={};for(var n in e)r[n]=t.call(i||this,e[n],n,e);return r}(e,clone$1):e}function isFunction$3(e){return"function"==typeof e||"object"===_typeof(e)&&null!==e&&!Array.isArray(e)}
/**
   * @param {{}} options
   * @param {number} options.fontSize                 文字大小
   * @param {string} options.fontFamily               文字字体
   * @param {string} options.fontStyle                字体样式:比如斜体
   * @param {number | string} options.fontWeight      文字粗细
   * @param {number } options.textStrokeWidth         文字描边线宽
   * @param {string } options.backgroundColor         文字背景颜色
   * @param {number } options.backgroundOpacity       文字背景透明度
   * @param {string } options.color                   文字颜色
   * @param {number } options.textStrokeColor         文字描边颜色
   * @param {number } options.imgOpacity              图片透明度
   * @param {number } options.width                   图片宽度
   * @param {number } options.height                  图片高度
   * @param {number } options.text                    文本
   * @param {number } options.image                   加载完成后的图片
   * @param {number } options.anchor                图片和文字的对应关系下面数字对因为位置位置
   *
   *        1 2 3
   *        8图片4
   *        7 6 5
   */
//参考 https://segmentfault.com/q/1010000043106168  可以发现斜体和加粗的顺序
function createBillboardTextureByAttribute(e){
// 图片的宽高给一个默认宽高
var t,i,r,n,o,s=e.fontSize,l=void 0===s?14:s,h=e.fontFamily,u=void 0===h?"Microsoft YaHei":h,p=e.fontWeight,c=void 0===p?"normal":p,d=e.textStrokeWidth,y=void 0===d?0:d,f=e.backgroundColor,m=e.backgroundOpacity,g=void 0===m?0:m,v=e.color,P=e.textStrokeColor,_=e.imgOpacity,w=void 0===_?1:_,T=e.width,k=e.height,M=e.text,O=e.image,S=e.anchor,I=void 0===S?"left":S,C=e.fontStyle,A=void 0===C?"normal":C;if(O||defined(M)||console.error("请传入文字或是图片"),O||(k=0,T=0),!defined(M)){var D=document.createElement("canvas"),x=D.getContext("2d");// 保存canvas的globalAlpha状态， 如果不保存之前的canvas状态，这最新一次的图形会自动继承上一次的canvas状态
return x.globalAlpha=w,// 这里处理图片设置透明度问题
D.width=T,D.height=k,x.drawImage(O,0,0,T,k),//绘制图片
x.save(),{canvas:D,width:T,height:k}}
// 遍历计算所有文字计算出来总高度和最大长度
var L=[],E=0,R=0;if(M.indexOf("\n")>0){for(var B=M.split("\n"),V=0;V<B.length;V++){
// 新增解决文本中有空格，获取span的宽高，转成canvas宽高效果不正确问题
var H=document.createElement("canvas"),N=H.getContext("2d");N.font="".concat(A," ").concat(c," ").concat(l,"px ").concat(u),N.strokeWidth=y,N.strokeStyle=P,N.textBaseline="bottom";var U=N.measureText(B[V]),G=Math.abs(U.actualBoundingBoxLeft)+Math.abs(U.actualBoundingBoxRight),W=U.actualBoundingBoxAscent,j=Math.max(U.width,G);j>E&&(E=j),R+=W,H.remove(),L.push({text:B[V],width:Math.ceil(j),height:R})}o=E}else{var $=document.createElement("canvas"),z=$.getContext("2d");z.font="".concat(A," ").concat(c," ").concat(l,"px ").concat(u),z.strokeWidth=y,z.strokeStyle=P,z.textBaseline="bottom";
// 新增解决文本中有空格，获取span的宽高，转成canvas宽高效果不正确问题
var q=z.measureText(M),Y=Math.abs(q.actualBoundingBoxLeft)+Math.abs(q.actualBoundingBoxRight);o=Math.max(q.width,Y),$.remove(),R=q.actualBoundingBoxAscent,L.push({text:M,width:Math.ceil(o),height:Math.ceil(R)})}
// 解决文字斜体计算文字宽度不正确问题,需要将textWidth增大
return"italic"!==A&&"oblique"!==A||(o+=Math.ceil(l/8)),O||""!==M||(o=1,R=1),n=(
// 在这里计算图片和文字宽高，根据关系进行位置排布
r=document.createElement("canvas")).getContext("2d"),"top-left"===I?(
// 计算文字和图片的整体宽高
i=o+T,t=R+k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,o,R,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,0,0,o,R),canvasTextDraw(n,L,v,A,c,l,u,0,0,y,P)):"top"===I?o>=T?(
// 计算文字和图片的整体宽高
i=o,t=R+k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,o/2-T/2,R,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,0,0,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,0,0,y,P)):(
// 计算文字和图片的整体宽高
i=T,t=R+k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,0,R,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,T/2-o/2,0,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,T/2-o/2,0,y,P)):"top-right"===I?(
// 计算文字和图片的整体宽高
i=o+T,t=R+k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,0,R,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,T,0,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,T,0,y,P)):"right"===I?
// 计算文字和图片的整体宽高
k>=R?(i=o+T,t=k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,0,0,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,T,k/2-R/2,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,T,k/2,y,P,2)):(i=o+T,t=R,r.width=i,r.height=t,O&&(n.drawImage(O,0,R/2-k/2,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,T,0,o,R),canvasTextDraw(n,L,v,A,c,l,u,T,0,y,P)):"bottom-right"===I?(
// 计算文字和图片的整体宽高
i=o+T,t=R+k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,0,0,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,T,k,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,T,k,y,P)):"bottom"===I?T>=o?(
// 计算文字和图片的整体宽高
i=T,t=R+k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,0,0,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,T/2-o/2,k,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,T/2-o/2,k,y,P)):(
// 计算文字和图片的整体宽高
i=o,t=R+k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,o/2-T/2,0,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,0,k,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,0,k,y,P)):"bottom-left"===I?(
// 计算文字和图片的整体宽高
i=o+T,t=R+k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,o,0,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,0,k,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,0,k,y,P)):"left"===I&&(k>=R?(
// 计算文字和图片的整体宽高
i=o+T,t=k,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,o,0,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,0,k/2-R/2,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,0,k/2,y,P,2)):(
// 计算文字和图片的整体宽高
i=o+T,t=R,r.width=i,r.height=t,n.globalAlpha=w,// 这里处理图片设置透明度问题
O&&(n.drawImage(O,o,R/2-k/2,T,k),//绘制图片
n.save()),canvasTextBackground(n,g,f,0,0,o,R),
// 文字
canvasTextDraw(n,L,v,A,c,l,u,0,0,y,P))),{canvas:r,width:i,height:t}}function loadImage(e){return new Promise((function(t,i){var r=new Image;//创建img标签
r.setAttribute("crossOrigin","anonymous"),r.onload=function(){t(r)},r.onerror=function(){i()},r.src=e}))}
/**
   * 根据比例，计算给出线段的位置点
   * @param {Array} controlPoints  线段的控制点
   * @param {Number} ratio        比例
   *
   * @return {Array} 返回按照比例计算出的线段位置点
   */function getLinePointsByRatio(e,t){if(t>=1)return e;for(var i=0,r=[0],n=0;n<e.length-1;n++){var o=[new minemap.Math.Vector3(e[n][0],e[n][1],e[n][2]),new minemap.Math.Vector3(e[n+1][0],e[n+1][1],e[n+1][2])],s=minemap.Measurement3D.distance(o);i+=parseFloat(s),r.push(i)}var l=i*t,h=r.indexOf(l);
//根据大于和小于的关系，确认百分比点的前一个控制点
if(h>-1)return e.slice(0,h);
// 下面是计算点在哪两个点之间
for(var u=0,p=0;p<r.length-1;p++)r[p]<l&&l<r[p+1]&&(
// 这里需要判断刚好在控制点
u=p);
// 根据location可以获取当前占比所在控制点区间是controlPoints[location]和controlPoints[location+1]之间
// location前面的点组成的组成的长度
for(var c=l-r[u],d=[new minemap.Math.Vector3(e[u][0],e[u][1],e[u][2]),new minemap.Math.Vector3(e[u+1][0],e[u+1][1],e[u+1][2])],y=minemap.Measurement3D.distance(d),f=c/parseFloat(y),m=new minemap.Math.Vector3(e[u][0],e[u][1],e[u][2]),g=minemap.Transforms.cartographicToCartesian3(m),v=new minemap.Math.Vector3(e[u+1][0],e[u+1][1],e[u+1][2]),P=minemap.Transforms.cartographicToCartesian3(v),_=[P[0]-g[0],P[1]-g[1],P[2]-g[2]],w=[_[0]*f+g[0],_[1]*f+g[1],_[2]*f+g[2]],T=minemap.Transforms.cartesian3ToCartographic(new minemap.Math.Vector3(w[0],w[1],w[2])),k=[],M=0;M<=u;M++)k.push(e[M]);return k.push(T),k}
/**
   * 根据比例，计算给出多边形的位置点
   * @param {Array} controlPoints  多边形的控制点
   * @param {Number} ratio        比例
   *
   * @return {Array} 返回按照比例计算出的多边形位置点
   */
/**
   * 根据primitive，返回primitive或是父级的gltf
   * @param {Array} primitive  多边形的控制点
   *
   * @return {Object} 返回gltf或是primitive
   */
function getSceneModelByPrimitive(e){return e.parent?getSceneModelByPrimitive(e.parent):e}function canvasTextBackground(e,t,i,r,n,o,s){e.globalAlpha=t,
// 设置填充的时候，发现计算的文字高度存在误差，所以在填充的时候加上数字
e.fillStyle=i,e.fillRect(r,n,o,s),e.save(),// 保存canvas的globalAlpha状态， 如果不保存之前的canvas状态，这最新一次的图形会自动继承上一次的canvas状态
e.globalAlpha=1}function canvasTextDraw(e,t,i,r,n,o,s,l,h,u,p,c){for(var d=0;d<t.length;d++)
// 文字
e.fillStyle=i,e.textBaseline="bottom",e.font="".concat(r," ").concat(n," ").concat(o,"px ").concat(s),c?(e.fillText(t[d].text,l,h+t[d].height/c),// 第二个参数指定从何处结束文本的y坐标
u&&(e.lineWidth=u,e.strokeStyle=p,e.strokeText(t[d].text,l,h+t[d].height/c))):(e.fillText(t[d].text,l,h+t[d].height),// 第二个参数指定从何处结束文本的y坐标
u&&(e.lineWidth=u,e.strokeStyle=p,e.strokeText(t[d].text,l,h+t[d].height)))}
// 根据类型知道是不是统一高度
function getUnitiveHeightByType(e){if(e.subType)switch(e.subType){case"rectangle":case"circle":case"sector":case"leaderText":case"ellipse":case"parallelogram":case"regularPolygon":case"trapezoid":case"lune":case"arc":return!0;case"simple":return"wall"!==(null==e?void 0:e.type);default:return!1}}
// post请求
function post(e,t){return new Promise((function(i,r){var n=new XMLHttpRequest;//第一步：创建需要的对象
n.open("POST",e,!0),//第二步：打开连接
n.setRequestHeader("Content-type","application/json"),//设置请求头 注：post方式必须设置请求头（在建立连接后设置请求头）
n.send(JSON.stringify(t)),
/**
       * 获取数据后的处理程序
       */
n.onreadystatechange=function(){
//请求后的回调接口，可将请求成功后要执行的程序写在其中，因为后端不定义，所以前端处理
if(4===n.readyState&&200==n.status){var e=JSON.parse(n.response);//获取到服务端返回的数据
200===e.code?i(e.data):r(e.data)}else 4===n.readyState&&200!=n.status&&r(n.response)}})).catch((function(){
// 这里写catch是为了请求失败，promise.all还继续放回正确顺序
return null}))}
// 获取场景的对应点的最大高度的promise请求
// 标号获取高度更新方法
function getHeightAndUpdateControlPoints(e,t){e instanceof Array&&Promise.all(e).then((function(e){var i=[],r=0,n=[];if(t.heightOffset.length>0){for(var o=[],s=0;s<e.length;s++)e[s]&&(n.push(e[s]),defined(t.heightOffset[s])&&o.push(t.heightOffset[s]));for(var l=0;l<o.length;l++)for(var h=o[l],u=0;u<n[l].length;u++)-32767!==n[l][u]&&(
// 这里-32767是后端定义的，标识查不到
n[l][u]=n[l][u]+h);r=n[0].length;for(var p=0;p<r;p++){for(var c=[],d=0;d<n.length;d++)-32767!==n[d][p]?
// 这里-32767是后端定义的，标识查不到
c.push(n[d][p]):c.push(0);var y=Math.max.apply(Math,c);i.push(y)}}else{for(var f=0;f<e.length;f++)e[f]&&n.push(e[f]);r=n[0].length;for(var m=0;m<r;m++){for(var g=[],v=0;v<n.length;v++)-32767!==n[v][m]?
// 这里-32767是后端定义的，标识查不到
g.push(n[v][m]):g.push(0);var P=Math.max.apply(Math,g);i.push(P)}}!
// 请求返回的高度赋值到数据中进行数据更新和重绘
function setFeatureControlPoints(e,t){if(t.plotFeature){
// 适合单个标号的更新
if(!t.noRedraw){for(var i=t.plotFeature,r=0;r<i.data.controlPoints.length;r++)i.data.controlPoints[r][2]=e[r];i.setData(i.data,t.editor._map,t.editor,!0)}isFunction$3(t.callback)&&(t.heightArray=e,t.callback(t))}else{for(
// 适合所有标号的更新
var n=0,o=t.editor._history._dataStore.getAllFeatureInstances(),s=0;s<o.length;s++){for(var l=o[s],h=o[s].data,u=0;u<h.controlPoints.length;u++)h.controlPoints[u][2]=e[n+u];l.setData(h,t.editor._map,t.editor,!0),n+=h.controlPoints.length}isFunction$3(t.callback)&&t.callback(t)}}(i,t)})).catch((function(e){console.error(e)}))}
// 设置请求三维场景高度的参数封装接口
function setRequestParams(e){var t=function getMaxHeightByScene(e,t,i,r){if(i&&i.length>0){var n,o=[];if(t.path.length>0)for(var s=0;s<t.path.length;s++){var l=clone$1(t);l.path=[t.path[s]];var h=void 0;h=post(r?i+"/get3DTileHeight"+r:i+"/get3DTileHeight",l),o.push(h)}return e.path.length>0&&(n=post(r?i+"/getTerrainHeight"+r:i+"/getTerrainHeight",e),o.push(n)),0===o.length?null:o}return null}({path:e.demUrlArray,position:e.positions},{path:e.tile3DUrlArray,position:e.positions},e.queryHeightUrl,e.token);return t}
// 根据类型知道是不是统一高度
// 因为feature的位置点数据可以是vector3，所以没办法数组克隆和常用方法的克隆
function featureDataClone(e){for(var t={},i=[],r=0;r<e.controlPoints.length;r++)i.push([e.controlPoints[r][0],e.controlPoints[r][1],e.controlPoints[r][2]]);for(var n=[],o=0;o<e.modifyPoints.length;o++)n.push([e.modifyPoints[o][0],e.modifyPoints[o][1],e.modifyPoints[o][2]]);return t.controlPoints=i,t.modifyPoints=n,t}function isClick(e,t){e.point=e.point||t.point,e.time=e.time||t.time;var i=e.point[0]-t.point[0],r=e.point[1]-t.point[1],n=Math.sqrt(i*i+r*r);return n<4||n<12&&t.time-e.time<300}
/**
  	 * 判断该多边形是否是自相交
  	 * @param positions 经纬度数组或者Vector3数组
  	 * @returns {boolean}
  	 */function isSelfIntersection(e){var t,i=[],o=_createForOfIteratorHelper(e);try{for(o.s();!(t=o.n()).done;){var s=t.value;i.push(s)}}catch(e){o.e(e)}finally{o.f()}var l=parseFloat(i[0][0]).toFixed(5),h=parseFloat(i[0][1]).toFixed(5),u=parseFloat(i[i.length-1][0]).toFixed(5),p=parseFloat(i[i.length-1][1]).toFixed(5);
// 自相交判断需要首尾坐标一致，若传来的数据没有首尾一致则进行补充
return l===u&&h===p||i.push(i[0]),function booleanClockwise(e){for(var t,i,r=getCoords(e),n=0,o=1;o<r.length;)t=i||r[0],n+=((i=r[o])[0]-t[0])*(i[1]+t[1]),o++;return n>0}(n(i))&&i.reverse(),
/**
   * Takes a {@link LineString|linestring}, {@link MultiLineString|multi-linestring},
   * {@link MultiPolygon|multi-polygon} or {@link Polygon|polygon} and
   * returns {@link Point|points} at all self-intersections.
   *
   * @name kinks
   * @param {Feature<LineString|MultiLineString|MultiPolygon|Polygon>} featureIn input feature
   * @returns {FeatureCollection<Point>} self-intersections
   * @example
   * var poly = turf.polygon([[
   *   [-12.034835, 8.901183],
   *   [-12.060413, 8.899826],
   *   [-12.03638, 8.873199],
   *   [-12.059383, 8.871418],
   *   [-12.034835, 8.901183]
   * ]]);
   *
   * var kinks = turf.kinks(poly);
   *
   * //addToMap
   * var addToMap = [poly, kinks]
   */
function kinks(e){var t,i,r={type:"FeatureCollection",features:[]};if("LineString"===(i="Feature"===e.type?e.geometry:e).type)t=[i.coordinates];else if("MultiLineString"===i.type)t=i.coordinates;else if("MultiPolygon"===i.type)t=[].concat.apply([],i.coordinates);else{if("Polygon"!==i.type)throw new Error("Input must be a LineString, MultiLineString, Polygon, or MultiPolygon Feature or Geometry");t=i.coordinates}return t.forEach((function(e){t.forEach((function(t){for(var i=0;i<e.length-1;i++)
// start iteration at i, intersections for k < i have already
// been checked in previous outer loop iterations
for(var n=i;n<t.length-1;n++){if(e===t){
// segments are adjacent and always share a vertex, not a kink
if(1===Math.abs(i-n))continue;
// first and last segment in a closed lineString or ring always share a vertex, not a kink
if(
// segments are first and last segment of lineString
0===i&&n===e.length-2&&
// lineString is closed
e[i][0]===e[e.length-1][0]&&e[i][1]===e[e.length-1][1])continue}var o=lineIntersects(e[i][0],e[i][1],e[i+1][0],e[i+1][1],t[n][0],t[n][1],t[n+1][0],t[n+1][1]);o&&r.features.push(point([o[0],o[1]]))}}))})),r}(r([i])).features.length>0}var o=function(){
/**
     * 读取数据
     * @param {objec} data  符合插件导出数据格式的对象
     * @param {function} callback  数据加载完成回调函数
     * @param {boolean} allHidden  是否导入数据全都不显示
     */
return _createClass((function DataReader(e){var t=e.history,i=e.map,r=e.editor;_classCallCheck(this,DataReader),this._history=t,this._map=i,this._editor=r}),[{key:"read",value:function read(e,t,i){var r=clone$1(e),n=null==r?void 0:r.features;if(n){for(var o=0;o<n.length;o++){var s=n[o].options,l=n[o].pointsData;if(i&&s.style){var h={};s.style.hasOwnProperty("pointVisible")&&s.style.pointVisible&&(h.pointVisible=!0,s.style.pointVisible=!1),s.style.hasOwnProperty("lineVisible")&&s.style.lineVisible&&(h.lineVisible=!0,s.style.lineVisible=!1),s.style.hasOwnProperty("strokeVisible")&&s.style.strokeVisible&&(h.strokeVisible=!0,s.style.strokeVisible=!1),s.style.hasOwnProperty("fillVisible")&&s.style.fillVisible&&(h.fillVisible=!0,s.style.fillVisible=!1),this._editor.importDataVisible.set(s.identificationCode.id,h)}this._editor.changeMode(s),
// 数据导入，默认绘制完成
this._editor._featureEditor.mode._feature.isDrawing=!1,this._editor._featureEditor.mode._feature.setData(l,this._map,this._editor,!0),
// 修改编辑状态, 这里需要测试下，假如正在编辑过程中，导入数据，这种情况需要处理下
this._editor._featureEditor.onEnd(),
// 渲染，
this._editor._featureRenderer.render()}if(isFunction$3(t)){var u=this;
// 在没有导入完全的情况下再次导入，只有一次回调
clearInterval(u.interval),u.interval=setInterval((function(){for(var e=u._history.dataStore.getAllFeatureInstances(),i="",r=0;r<e.length;r++){var n,o=e[r];if("gltf"===(null==o||null===(n=o.minemapInstance)||void 0===n?void 0:n.type)){var s,l=null==o||null===(s=o.minemapInstance)||void 0===s||null===(s=s.sceneComponent)||void 0===s?void 0:s.id;if(l){var h=u._map.getSceneComponent(l);i+="loaded"===(null==h?void 0:h.state)}}}i.indexOf("false")>-1||(t(),clearInterval(u.interval))}),50)}}}},{key:"destroy",value:function destroy(){}}])}(),s=function(){return _createClass((function DataWriter(e){var t=e.history,i=e.map;_classCallCheck(this,DataWriter),this._history=t,this._map=i}),[{key:"write",value:function write(e){for(var t=this._map.getCenter(),i={useId:"",mapInfo:{zoom:this._map.getZoom(),centerLngLat:[t.lng,t.lat]},features:[]},r=0;r<e.length;r++){var n=e[r];if(n.children){if(n.children.length){for(var o=n._options,s={},l=0;l<n.children.length;l++){var h,u=n.children[l];null!=u&&null!==(h=u.minemapInstance)&&void 0!==h&&h.style&&Object.assign(s,u.minemapInstance.style)}o.style=s;
// 存一份控制点数据
var p=n.data;i.features.push({options:o,pointsData:p})}}else{var c,d=n._options,y={};if(null==n||null===(c=n.minemapInstance)||void 0===c||!c.style)continue;Object.assign(y,n.minemapInstance.style),d.style=y;
// 存一份控制点数据
var f=n.data;i.features.push({options:d,pointsData:f})}}return i}},{key:"destroy",value:function destroy(){}}])}();
/**
   * 添加事件监听
   * @param {string}                           type
   * @param {Function}                         listener
   * @param {[_: string]: Array<Listener> }    listenerList
   * @private
   */
function _addEventListener(e,t,i){i[e]&&-1!==i[e].indexOf(t)||(i[e]=i[e]||[],i[e].push(t))}
/**
   * 删除事件监听
   * @param {string}                           type
   * @param {Function}                         listener
   * @param {[_: string]: Array<Listener> }    listenerList
   * @private
   */function _removeEventListener(e,t,i){if(i&&i[e]){var r=i[e].indexOf(t);-1!==r&&i[e].splice(r,1)}}var l=_createClass((
/**
   *
   * @param {string}    type
   * @param {{}}        data
   */
function Event(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};_classCallCheck(this,Event),extend$1(this,t),this.type=e})),h=function(e){
/**
     *
     * @param {[_:string]: string}       error   错误信息
     * @param {{}}                       data
     */
function ErrorEvent(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return _classCallCheck(this,ErrorEvent),_callSuper(this,ErrorEvent,["error",extend$1({error:e},t)])}return _inherits(ErrorEvent,e),_createClass(ErrorEvent)}(l),u=function(){return _createClass((function Evented(){_classCallCheck(this,Evented)}),[{key:"on",value:
/**
       * 添加一个具体事件的监听器.
       *
       * @param {string}   type       监听的事件类型.
       * @param {Function} listener   监听器的具体执行方法.
       * @returns {Evented}
       */
function on(e,t){return this._listeners=this._listeners||{},_addEventListener(e,t,this._listeners),this}
/**
       * 删除一个具体事件的监听器
       *
       * @param {string} type         监听的事件类型.
       * @param {Function} listener   监听器的具体执行方法.
       * @returns {Evented}
       */},{key:"off",value:function off(e,t){return _removeEventListener(e,t,this._listeners),_removeEventListener(e,t,this._oneTimeListeners),this}
/**
       * 添加一次性执行事件
       *
       * @param {string} type         监听的事件类型.
       * @param {Function} listener   监听器的具体执行方法.
       * @returns {Evented|Promise<Event>}
       */},{key:"once",value:function once(e,t){var i=this;return t?(this._oneTimeListeners=this._oneTimeListeners||{},_addEventListener(e,t,this._oneTimeListeners),this):new Promise((function(t){return i.once(e,t)}))}},{key:"fire",value:function fire(e,t){"string"==typeof e&&(e=new l(e,t||{}));var i=e.type;if(this.listens(i)){e.target=this;
// make sure adding or removing listeners inside other listeners won't cause an infinite loop
var r,n=_createForOfIteratorHelper(this._listeners&&this._listeners[i]?this._listeners[i].slice():[]);try{for(n.s();!(r=n.n()).done;){var o=r.value;o&&o.call(this,e)}}catch(e){n.e(e)}finally{n.f()}var s,u=_createForOfIteratorHelper(this._oneTimeListeners&&this._oneTimeListeners[i]?this._oneTimeListeners[i].slice():[]);try{for(u.s();!(s=u.n()).done;){var p=s.value;_removeEventListener(i,p,this._oneTimeListeners),p&&
// test-render 临时修改 不确定是什么问题
p.call(this,e)}}catch(e){u.e(e)}finally{u.f()}var c=this._eventedParent;c&&(extend$1(e,"function"==typeof this._eventedParentData?this._eventedParentData():this._eventedParentData),c.fire(e));
// To ensure that no error events are dropped, print them to the
// console if they have no listeners.
}else e instanceof h&&console.error(e.error);return this}
/**
       * 判断自己或者自己的父监听器是否监听某事件
       *
       * @param {string} type  事件类型.
       * @returns {boolean}
       * @private
       */},{key:"listens",value:function listens(e){return!!(this._listeners&&this._listeners[e]&&this._listeners[e].length>0||this._oneTimeListeners&&this._oneTimeListeners[e]&&this._oneTimeListeners[e].length>0||this._eventedParent&&this._eventedParent.listens(e))}
/**
       * 设置监听透传的父监听器
       * @param {Evented}          parent
       * @param {{}|(()=>Object)}  data
       * @returns {Evented} `this`
       * @private
       */},{key:"setEventedParent",value:function setEventedParent(e,t){return this._eventedParent=e,this._eventedParentData=t,this}}])}(),p=function(){
/**
     *
     * @param {string}          id     feature的id
     * @return {BaseFeature}
     */
return _createClass((function DataStore(e){_classCallCheck(this,DataStore),this.featureMap=new Map,this._editor=e}),[{key:"getFeatureInstancesById",value:function getFeatureInstancesById(e){return this.featureMap.get(e)}
/**
       * 查询某个id的feature是否存在
       *
       * @param {string}     id   feature id
       * @return {boolean}
       */},{key:"hasFeature",value:function hasFeature(e){return this.featureMap.has(e)}
/**
       * 添加一个feature实例对象
       *
       * @param {BaseFeature|ComposedFeature}  instance
       */},{key:"addFeatureInstance",value:function addFeatureInstance(e){this.featureMap.set(e.id,e)}
/**
       * 删除一个feature instance
       * @param {BaseFeature|ComposedFeature}   instance
       */},{key:"removeFeatureInstance",value:function removeFeatureInstance(e){this.removeFeatureInstanceById(e.id)}
/**
       * 通过id删除feature
       *
       * @param {string}  id
       */},{key:"removeFeatureInstanceById",value:function removeFeatureInstanceById(e){this.featureMap.has(e)&&(this.featureMap.get(e).destroy(this._editor._map),this.featureMap.delete(e))}
/**
       * 获取所有的feature实例对象
       *
       * @return {Array<BaseFeature>}
       */},{key:"getAllFeatureInstances",value:function getAllFeatureInstances(){for(var e=this.featureMap.values(),t=[],i=e.next();!i.done;)t.push(i.value),i=e.next();return t}},{key:"destroy",value:function destroy(e){this.featureMap.forEach((function(t){t.destroy(e)})),this.featureMap.clear()}
/**
       * 获取所有的实例对象中的layerId
       *
       * @return {Array<BaseFeature>}
       */},{key:"getAllLayerByFeatureInstances",value:function getAllLayerByFeatureInstances(){for(var e=[],t=this.getAllFeatureInstances(),i=0;i<t.length;i++){var r;if(null!==(r=t[i])&&void 0!==r&&null!==(r=r.minemapInstance)&&void 0!==r&&null!==(r=r.layer)&&void 0!==r&&r.id&&e.push(t[i].minemapInstance.layer.id),t[i].hasOwnProperty("children"))for(var n=0;n<t[i].children.length;n++){var o,s=t[i].children[n];null!=s&&null!==(o=s.minemapInstance)&&void 0!==o&&null!==(o=o.layer)&&void 0!==o&&o.id&&e.push(s.minemapInstance.layer.id)}}return e}}])}(),c={
// EDIT_RECORD_CREATE: "edit.record.create", // 地图编辑操作记录新增事件
EDIT_UNDO:"plot.undo",
// 地图编辑撤销上一步操作事件
EDIT_REDO:"plot.redo",
// 地图编辑重复上一步操作事件
SELECTED:"selected",
// 地图编辑图形选中事件
UNSELECTED:"unselected",
// 地图编辑图形失焦事件
// DRAW_UPDATE: "draw.update", // 地图编辑 feature 更新事件
// DRAW_SELECT_MOVE_CHANGE: "draw.selectmovechange", // 编辑操作中鼠标移动的事件
// DRAW_MODE_CHANGE: "draw.modechange", // 编辑操作中，编辑方式改变的事件
// DRAW_CREATE: "draw.create", // 编辑操作，标号标绘完成事件
// DRAW_SELECTION_CHANGE: "draw.selectionchange", // 编辑操作，标号选中改变事件
// DRAW_ACTIONABLE: "draw.actionable", // 编辑标绘插件激活事件
// DRAW_COMBINE: "draw.combine", // 合并同类型图形事件成功事件
// DRAW_UNCOMBINE: "draw.uncombine", // 拆分同类型图形事件成功事件
// DRAW_REPLACE: "draw.replace", // 合并线面/拆分线面事件成功事件
// DRAW_MOVING: "draw.moving", // 绘制时拖动鼠标触发的事件
DRAW_START:"draw.start",
// 绘制开始事件
DRAW_END:"draw.end",
// 绘制结束事件
NEED_RENDER:"need_render",
// 需要执行渲染
CLICK:"click",DBLCLICK:"dblclick",MOUSEDOWN:"mousedown",MOUSEUP:"mouseup",MOUSEMOVE:"mousemove",KEYUP:"keyup",KEYDOWN:"keydown",CONTEXTMENU:"contextmenu",ZOOMEND:"zoomend",ZOOM:"zoom",TRANSLATION_END:"translation.end",
// 标号平移
CONTROLPOINT_DRAGEND:"controlPoint.dragEnd",CONTROLPOINT_DRAGSTART:"controlPoint.dragStart",CONTROLPOINT_DRAGMOVE:"controlPoint.dragMove",MAPMOVESTART:"movestart",
// 地图平移
MAPMOVEEND:"moveend",
// 地图结束
MIDDLEPOINT_CHANGE:"middlePoint.change",MIDDLEPOINT_DRAGEND:"middlePoint.dragEnd",MIDDLEPOINT_DRAGSTART:"middlePoint.dragStart",MIDDLEPOINT_DRAGMOVE:"middlePoint.dragMove",DRAW_CONTROLPOINTADD:"draw.controlPointClickAdd",DRAW_INTERSECT:"draw.intersect"},d=Object.freeze({__proto__:null,EventType:c}),y=function(){
/**
     * 获取实例存储对象
     *
     * @return {DataStore}
     */
return _createClass((function History(e){var t=e.editor;_classCallCheck(this,History),this.cursor=-1,this.commands=[],this._dataStore=new p(t),this._editor=t}),[{key:"dataStore",get:function get(){return this._dataStore}
/**
       * 添加一个command操作
       *
       * @param {Command}   command
       * @return {History}
       */},{key:"addCommand",value:function addCommand(e){if(e){this.cursor+1<this.commands.length&&(this.commands=this.commands.slice(0,this.cursor+1)),this.commands.push(e);var t=this.commands.length;this.cursor=t-1}return this}
/**
       * 撤销一个操作记录
       * @return {null}
       */},{key:"undoCommand",value:function undoCommand(){var e=this.commands.length,t=null;return 0===e&&(this.cursor=-1),e>0&&this.cursor>-1&&(t=this.commands[this.cursor],this.cursor=this.cursor-1),t}
/**
       * 执行上一步操作
       * @return {null}
       */},{key:"redoCommand",value:function redoCommand(){var e=this.commands.length;0===e&&(this.cursor=-1);var t=null;return e>0&&this.cursor<e-1&&(t=this.commands[this.cursor+1],this.cursor=this.cursor+1),t}
/**
       * 获取当前的操作
       *
       * @return {Command|null}
       */},{key:"getCurrentCommand",value:function getCurrentCommand(){var e=this.commands.length;if(0===e)return null;var t=null;return this.cursor>-1&&this.cursor<e&&(t=this.commands[this.cursor]),t}
/**
       * 获取所有的command
       *
       * @return {Array<Command>}
       */},{key:"getAllCommands",value:function getAllCommands(){return this.commands}
/**
       * 清除历史
       */},{key:"clear",value:function clear(){this.cursor=-1,this.commands=[]}},{key:"destroy",value:function destroy(){this.clear(),this.dataStore.destroy(this._editor._map)}}])}(),f=function(){return _createClass((
/**
     *
     * @param {string}                 id
     * @param {Symbol}                 type
     * @param {Symbol}                 action
     */
function Command(e){var t=e.id,i=e.type,r=e.action,n=e.positions,o=e.options;_classCallCheck(this,Command),this.id=t||getUID(),this.type=i||0,this.action=r||0,this.timestamp=Date.now(),this.positions=n||{},this.options=o||null}),[{key:"getType",value:function getType(){return this.type||0}},{key:"getAction",value:function getAction(){return this.action||0}},{key:"getPositions",value:function getPositions(){return this.positions||{}}},{key:"getOptions",value:function getOptions(){return this.options||null}}])}(),m="point",g="line",v="polygon",P="wall",_="composed",w={RELATIVE_TO_SURFACE:"surface",
// 海拔高度
BASE_TO_ALTITUDE:"altitude",
// 相对地表
ADAPT_TO_TERRAIN:"project_to_ground"},T={COMBAT:"combat",SIMPLE:"simple",MODEL:"model",BOUNDING_BOX:"bounding-box",CONTROL_POINTS:"control-points"},k={SIMPLE:"simple",WALL_WITH_INDICATOR:"wall_with_indicator"},M={ADAPT_TO_TERRAIN:"ADAPT_TO_TERRAIN",DEPTH_TEST:"DEPTH_TEST",DOUBLE_SIDED:"DOUBLE_SIDED",METER_UNIT:"METER_BASE_UNIT",PIXEL_UNIT:"PIXEL_BASE_UNIT",VOLUME_SHOW:"VOLUME_SHOW",
//以体的形式展示
WITH_LINE_WIDTH:"WITH_LINE_WIDTH",
//支持线宽
WITH_TEXTURE:"WITH_TEXTURE",
//支持纹理
DRAGGABLE:"DRAGGABLE",
//可拖动
LINELAYER:"LINELAYER",LINEPRIMITIVE:"LINEPRIMITIVE",FILLLAYER:"FILLLAYER",EXTRUSIONLAYER:"EXTRUSIONLAYER",POLYGONPRIMITIVE:"POLYGONPRIMITIVE",SPRITELAYER:"SPRITELAYER",MARKER:"MARKER",POINT:"POINT",CIRCLR:"CIRCLE",BILLBOARD:"BILLBOARD",SYMBOL:"SYMBOL",GLTF:"GLTF",WALL:"WALL"},O=Object.freeze({__proto__:null,COMPOSED_FEATURE:_,FEATURE_DISPLAY_MODE:w,LINE_FEATURE:g,LINE_FEATURE_SUB_TYPES:{COMBAT:"combat",SIMPLE:"simple"},MINEMAP_IMPL_FEATURES:M,POINT_FEATURE:m,POINT_FEATURE_SUB_TYPES:T,POLYGON_FEATURE:v,POLYGON_FEATURE_SUB_TYPES:{COMBAT:"combat",SIMPLE:"simple"},WALL_FEATURE:P,WALL_FEATURE_SUB_TYPES:k}),S={DRAW_LINE:g,DRAW_POLYGON:v,DRAW_POINT:m,DRAW_WALL:P,DRAW_COMPOSED:_,SIMPLE_SELECT:"simple_select",DIRECT_SELECT:"direct_select",FREE_DRAWING:"free_drawing",STATIC:"static"},I=_createClass((function IdentificationCode(e){var t=e.type,i=e.subType,r=e.code,n=e.id;_classCallCheck(this,IdentificationCode),this.type=t,this.subType=i,this.code=r,this.id=n})),C=function(){return _createClass((
/**
     * @param {{}}                               options
     * @param {{string:any}}                     options.style                样式
     * @param {IdentificationCode}               options.identificationCode   唯一id
     * @param {boolean}                          options.draggable            feature是否可拖拽,预留属性，暂未实现
     *
     */
function MineMapObjectImpl(e){_classCallCheck(this,MineMapObjectImpl),this._options=e,this.identificationCode=e.identificationCode;var t=e.displayMode,i=e.depthTest,r=e.doubleSided;this._displayMode=t,this._depthTest=i,this._doubleSided=r}),[{key:"options",get:function get(){return this._options}
/**
       * 设置depthTest
       * @param depthTest
       */},{key:"depthTest",get:
/**
       * 获取depthTest状态
       * @return {boolean}
       */
function get(){return this._depthTest}
/**
       * 设置图形展示模式， 贴地、相对地表（有地形相对地形，无地形相对椭球表面）、海拔高度    单位米
       *
       * @param mode
       */,set:function set(e){this._depthTest=e}},{key:"displayMode",get:
/**
       * 获取图形的展示模式
       *
       * @return {string}
       */
function get(){return this._displayMode}
/**
       * 设置doubleSided双面绘制的状态
       * @param depthTest
       */,set:function set(e){this._displayMode=e}},{key:"doubleSided",get:
/**
       * 获取doubleSided状态
       * @return {boolean}
       */
function get(){return this._doubleSided}
/**
       * 渲染feature数据
       */,set:function set(e){this._doubleSided=e}},{key:"render",value:function render(){}
/**
       * 获取当前feature的geojson数据
       */},{key:"getGeoJSONData",value:function getGeoJSONData(){return this.data}
/**
       * 获取当前数据
       * @return {Array<{cartographic: array, controlPoint: array}>}
       */},{key:"getData",value:function getData(){return this.data||console.warn("请检查当前数据为空"),this.data}
/**
       * 更新位置数据
       *
       * @param data
       */},{key:"setData",value:function setData(e){if(!e)throw new Error("请检查当前的数据是否有问题");this.data=clone$1(e)}
/**
       * 更新当前的控制点
       */},{key:"updateControlPoints",value:function updateControlPoints(){}
/**
       * 获取控制点
       */},{key:"getControlPoints",value:function getControlPoints(){return this.controlPoints}
/**
       * 获取边界点,这个需要每个类进行覆写
       * @return {Array<{cartographic: array, controlPoint: array}>}
       */},{key:"getBoundingPoints",value:function getBoundingPoints(){return this.boundingPoints}
/**
       */},{key:"addTo",value:function addTo(){}
/**
       * 通过类型更新样式
       *
       */},{key:"updateStyleByType",value:function updateStyleByType(){
// if (!this.hasOwnProperty(type)) {
//     throw new Error("当前样式不存在，请注意传参!");
// }
// this[type] = value;
}
/**
       * 更新样式
       * @param {{string:any}}  style
       */},{key:"updateStyle",value:function updateStyle(e){for(var t in this.style=e,this.style||
//todo 未来改成报错！
console.warn("当前样式不存在"),this.style)this.updateStyleByType(t,this.style[t])}
/**
       * 对象销毁
       */},{key:"destroy",value:function destroy(){}}])}();C.features=new Set;var A=new C({style:{}}),D=function(){
/**
     * 获取options数据
     *
     * @return {*|{}}
     */
return _createClass((
/**
     *
     * @param options
     * @param {string}                        options.displayMode               数据展示方式
     * @param {string}                        options.id                        feature的id
     * @param {boolean}                       options.depthTest                 是否开启深度测试
     * @param {boolean}                       options.doubleSided               是否开启双面绘制
     * @param {boolean}                       options.type                      feature的基础类型
     * @param {boolean}                       options.subType                   feature的二级分类
     * @param {boolean}                       options.code                      feature的军事标号
     * @param {boolean}                       options.draggable                 feature是否可拖拽
     * @param {string}                        [options.id]                            标绘对象的唯一标识
     * @param {BaseFeature|ComposedFeature}   options.foreignFeature            外部的feature，但是可能会和当前有些数据关联，但是并不存在空间绘制关联
     */
function BaseFeature(e){_classCallCheck(this,BaseFeature),this._options=shallowCopy(e),this.identificationCode=e.identificationCode,this.id=e.identificationCode.id,
// this._displayMode =
//   options.displayMode || FEATURE_DISPLAY_MODE.RELATIVE_TO_SURFACE;
// this.minemapObjectWrappers = [];
// this._depthTest = options.depthTest;
// this._doubleSided = options.doubleSided;
this.isBasicFeature=!0,this.data={cartographic:[],
// 存放鼠标点击点通过算法计算后的拟合数据
controlPoints:[],
// 存放鼠标点击的控制点
modifyPoints:[]},this.isDrawing=!0,this.minemapInstance=A}),[{key:"options",get:function get(){return this._options}
/**
       * 获取最合适的minemap impl对象实例，保证在绘制时满足当前的需求
       */},{key:"getPreferredMineMapImpl",value:function getPreferredMineMapImpl(){}
/**
       * 当前对象更新
       *
       */},{key:"update",value:function update(){}
/**
       *
       * @param map
       */},{key:"render",value:function render(e){var t;
//自己的mesh真实渲染
null===(t=this.minemapInstance)||void 0===t||t.render(e)}
/**
       * 设置数据
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}  data
       * @param {Object}  map     minemap的实例化对象
       * @param {Object}  editor  插件封装对外暴露的类
       */},{key:"setData",value:function setData(e,t,i,r){this.data=clone$1(e),this.minemapInstance&&this.minemapInstance.setData(this.data,t,i,r)}
/**
       * 获取数据
       * @return {Array<{cartographic: Vector3, controlPoints: Array<Vector3>}>}
       */},{key:"getData",value:function getData(){return this.data}
/**
       * 添加到地图上
       * @param       {minemap.Map}      map
       */},{key:"addTo",value:function addTo(){}},{key:"layerIndex",get:function get(){return this._layerIndex},set:function set(e){this._layerIndex=e}
/**
       * 设定显示隐藏
       *
       */},{key:"show",get:
/**
       * 获取显示隐藏的状态
       */
function get(){return this._show}
/**
       * 获取展示方式
       * @return    {string}
       */,set:function set(e){this._show=e}},{key:"displayMode",get:function get(){return this._displayMode}
/**
       * 设置展示方式
       * @param       {string}    mode
       */,set:function set(e){this._displayMode=e}
/**
       * 设置depthTest
       * @param depthTest
       */},{key:"depthTest",get:
/**
       * 获取depthTest状态
       * @return {boolean}
       */
function get(){return this._depthTest}
/**
       * 设置doubleSided双面绘制的状态
       * @param depthTest
       */,set:function set(e){this._depthTest=e}},{key:"doubleSided",get:
/**
       * 获取doubleSided状态
       * @return {boolean}
       */
function get(){return this._doubleSided},set:function set(e){this._doubleSided=e}},{key:"destroy",value:function destroy(e){var t;null===(t=this.minemapInstance)||void 0===t||t.destroy(e)}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){this.minemapInstance&&this.minemapInstance.updateStyle(e,t)}}])}();
/**
   * 所有feature的基类，用于盛放minemap的对象的包裹类的容器和渲染的中间执行
   * @class BaseFeature
   * @property     {Array<MineMapObjectImpl>}      minemapObjectWrappers    可选择的使用minemap绘制对象
   * @property     MineMapObjectImpl               minemapInstance          当前直接绘制的mienamp绘制对象
   * @property     {ComposedFeature|null}          parent                   父容器或者
   * @property     {IdentificationCode}            identificationCode       标号类型识别码
   * @property     {boolean}                       isBasicFeature           当前的标号为基础的feature，并非为组合feature
   * @property     {boolean}                       _show                    当前的feature是否显示
   * @property     {boolean}                       added                    当前是否已经添加到地图上
   * @property     {{}}                            _options                 当前对象的options
   * @property    {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data                 当前的点位数据
   */
/**
   * Callback for coordEach
   *
   * @callback coordEachCallback
   * @param {Array<number>} currentCoord The current coordinate being processed.
   * @param {number} coordIndex The current index of the coordinate being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed.
   * @param {number} geometryIndex The current index of the Geometry being processed.
   */
/**
   * Iterate over coordinates in any GeoJSON object, similar to Array.forEach()
   *
   * @name coordEach
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentCoord, coordIndex, featureIndex, multiFeatureIndex)
   * @param {boolean} [excludeWrapCoord=false] whether or not to include the final coordinate of LinearRings that wraps the ring in its iteration.
   * @returns {void}
   * @example
   * var features = turf.featureCollection([
   *   turf.point([26, 37], {"foo": "bar"}),
   *   turf.point([36, 53], {"hello": "world"})
   * ]);
   *
   * turf.coordEach(features, function (currentCoord, coordIndex, featureIndex, multiFeatureIndex, geometryIndex) {
   *   //=currentCoord
   *   //=coordIndex
   *   //=featureIndex
   *   //=multiFeatureIndex
   *   //=geometryIndex
   * });
   */
function coordEach$1(e,t,i){
// Handles null Geometry -- Skips this GeoJSON
if(null!==e)
// This logic may look a little weird. The reason why it is that way
// is because it's trying to be fast. GeoJSON supports multiple kinds
// of objects at its root: FeatureCollection, Features, Geometries.
// This function has the responsibility of handling all of them, and that
// means that some of the `for` loops you see below actually just don't apply
// to certain inputs. For instance, if you give this just a
// Point geometry, then both loops are short-circuited and all we do
// is gradually rename the input until it's called 'geometry'.
// This also aims to allocate as few resources as possible: just a
// few numbers and booleans, rather than any temporary arrays as would
// be required with the normalization approach.
for(var r,n,o,s,l,h,u,p,c=0,d=0,y=e.type,f="FeatureCollection"===y,m="Feature"===y,g=f?e.features.length:1,v=0;v<g;v++){l=(p=!!(u=f?e.features[v].geometry:m?e.geometry:e)&&"GeometryCollection"===u.type)?u.geometries.length:1;for(var P=0;P<l;P++){var _=0,w=0;
// Handles null Geometry -- Skips this geometry
if(null!==(s=p?u.geometries[P]:u)){h=s.coordinates;var T=s.type;switch(c=!i||"Polygon"!==T&&"MultiPolygon"!==T?0:1,T){case null:break;case"Point":if(!1===t(h,d,v,_,w))return!1;d++,_++;break;case"LineString":case"MultiPoint":for(r=0;r<h.length;r++){if(!1===t(h[r],d,v,_,w))return!1;d++,"MultiPoint"===T&&_++}"LineString"===T&&_++;break;case"Polygon":case"MultiLineString":for(r=0;r<h.length;r++){for(n=0;n<h[r].length-c;n++){if(!1===t(h[r][n],d,v,_,w))return!1;d++}"MultiLineString"===T&&_++,"Polygon"===T&&w++}"Polygon"===T&&_++;break;case"MultiPolygon":for(r=0;r<h.length;r++){for(w=0,n=0;n<h[r].length;n++){for(o=0;o<h[r][n].length-c;o++){if(!1===t(h[r][n][o],d,v,_,w))return!1;d++}w++}_++}break;case"GeometryCollection":for(r=0;r<s.geometries.length;r++)if(!1===coordEach$1(s.geometries[r],t,i))return!1;break;default:throw new Error("Unknown Geometry Type")}}}}}
/**
   * Callback for featureEach
   *
   * @callback featureEachCallback
   * @param {Feature<any>} currentFeature The current Feature being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   */
/**
   * Iterate over features in any GeoJSON object, similar to
   * Array.forEach.
   *
   * @name featureEach
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentFeature, featureIndex)
   * @returns {void}
   * @example
   * var features = turf.featureCollection([
   *   turf.point([26, 37], {foo: 'bar'}),
   *   turf.point([36, 53], {hello: 'world'})
   * ]);
   *
   * turf.featureEach(features, function (currentFeature, featureIndex) {
   *   //=currentFeature
   *   //=featureIndex
   * });
   */function featureEach$2(e,t){if("Feature"===e.type)t(e,0);else if("FeatureCollection"===e.type)for(var i=0;i<e.features.length&&!1!==t(e.features[i],i);i++);}
/**
   * Callback for geomEach
   *
   * @callback geomEachCallback
   * @param {Geometry} currentGeometry The current Geometry being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {Object} featureProperties The current Feature Properties being processed.
   * @param {Array<number>} featureBBox The current Feature BBox being processed.
   * @param {number|string} featureId The current Feature Id being processed.
   */
/**
   * Iterate over each geometry in any GeoJSON object, similar to Array.forEach()
   *
   * @name geomEach
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentGeometry, featureIndex, featureProperties, featureBBox, featureId)
   * @returns {void}
   * @example
   * var features = turf.featureCollection([
   *     turf.point([26, 37], {foo: 'bar'}),
   *     turf.point([36, 53], {hello: 'world'})
   * ]);
   *
   * turf.geomEach(features, function (currentGeometry, featureIndex, featureProperties, featureBBox, featureId) {
   *   //=currentGeometry
   *   //=featureIndex
   *   //=featureProperties
   *   //=featureBBox
   *   //=featureId
   * });
   */
/**
   * Callback for flattenEach
   *
   * @callback flattenEachCallback
   * @param {Feature} currentFeature The current flattened feature being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed.
   */
/**
   * Iterate over flattened features in any GeoJSON object, similar to
   * Array.forEach.
   *
   * @name flattenEach
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentFeature, featureIndex, multiFeatureIndex)
   * @example
   * var features = turf.featureCollection([
   *     turf.point([26, 37], {foo: 'bar'}),
   *     turf.multiPoint([[40, 30], [36, 53]], {hello: 'world'})
   * ]);
   *
   * turf.flattenEach(features, function (currentFeature, featureIndex, multiFeatureIndex) {
   *   //=currentFeature
   *   //=featureIndex
   *   //=multiFeatureIndex
   * });
   */
function flattenEach$1(e,t){!function geomEach$1(e,t){var i,r,n,o,s,l,h,u,p,c,d=0,y="FeatureCollection"===e.type,f="Feature"===e.type,m=y?e.features.length:1;
// This logic may look a little weird. The reason why it is that way
// is because it's trying to be fast. GeoJSON supports multiple kinds
// of objects at its root: FeatureCollection, Features, Geometries.
// This function has the responsibility of handling all of them, and that
// means that some of the `for` loops you see below actually just don't apply
// to certain inputs. For instance, if you give this just a
// Point geometry, then both loops are short-circuited and all we do
// is gradually rename the input until it's called 'geometry'.

// This also aims to allocate as few resources as possible: just a
// few numbers and booleans, rather than any temporary arrays as would
// be required with the normalization approach.
for(i=0;i<m;i++){for(l=y?e.features[i].geometry:f?e.geometry:e,u=y?e.features[i].properties:f?e.properties:{},p=y?e.features[i].bbox:f?e.bbox:void 0,c=y?e.features[i].id:f?e.id:void 0,s=(h=!!l&&"GeometryCollection"===l.type)?l.geometries.length:1,n=0;n<s;n++)
// Handle null Geometry
if(null!==(o=h?l.geometries[n]:l))switch(o.type){case"Point":case"LineString":case"MultiPoint":case"Polygon":case"MultiLineString":case"MultiPolygon":if(!1===t(o,d,u,p,c))return!1;break;case"GeometryCollection":for(r=0;r<o.geometries.length;r++)if(!1===t(o.geometries[r],d,u,p,c))return!1;break;default:throw new Error("Unknown Geometry Type")}else if(!1===t(null,d,u,p,c))return!1;
// Only increase `featureIndex` per each feature
d++}}(e,(function(e,i,r,n,o){
// Callback for single geometry
var s,l=null===e?null:e.type;switch(l){case null:case"Point":case"LineString":case"Polygon":return!1!==t(feature(e,r,{bbox:n,id:o}),i,0)&&void 0}
// Callback for multi-geometry
switch(l){case"MultiPoint":s="Point";break;case"MultiLineString":s="LineString";break;case"MultiPolygon":s="Polygon"}for(var h=0;h<e.coordinates.length;h++){var u=e.coordinates[h];if(!1===t(feature({type:s,coordinates:u},r),i,h))return!1}}))}
/**
   * Returns a cloned copy of the passed GeoJSON Object, including possible 'Foreign Members'.
   * ~3-5x faster than the common JSON.parse + JSON.stringify combo method.
   *
   * @name clone
   * @param {GeoJSON} geojson GeoJSON Object
   * @returns {GeoJSON} cloned GeoJSON Object
   * @example
   * var line = turf.lineString([[-74, 40], [-78, 42], [-82, 35]], {color: 'red'});
   *
   * var lineCloned = turf.clone(line);
   */function clone(e){if(!e)throw new Error("geojson is required");switch(e.type){case"Feature":return cloneFeature(e);case"FeatureCollection":
/**
   * Clone Feature Collection
   *
   * @private
   * @param {FeatureCollection<any>} geojson GeoJSON Feature Collection
   * @returns {FeatureCollection<any>} cloned Feature Collection
   */
return function cloneFeatureCollection(e){var t={type:"FeatureCollection"};
// Preserve Foreign Members
return Object.keys(e).forEach((function(i){switch(i){case"type":case"features":return;default:t[i]=e[i]}})),
// Add features
t.features=e.features.map((function(e){return cloneFeature(e)})),t}
/**
   * Clone Geometry
   *
   * @private
   * @param {Geometry<any>} geometry GeoJSON Geometry
   * @returns {Geometry<any>} cloned Geometry
   */(e);case"Point":case"LineString":case"Polygon":case"MultiPoint":case"MultiLineString":case"MultiPolygon":case"GeometryCollection":return cloneGeometry(e);default:throw new Error("unknown GeoJSON type")}}
/**
   * Clone Feature
   *
   * @private
   * @param {Feature<any>} geojson GeoJSON Feature
   * @returns {Feature<any>} cloned Feature
   */function cloneFeature(e){var t={type:"Feature"};
// Preserve Foreign Members
return Object.keys(e).forEach((function(i){switch(i){case"type":case"properties":case"geometry":return;default:t[i]=e[i]}})),
// Add properties & geometry last
t.properties=cloneProperties(e.properties),t.geometry=cloneGeometry(e.geometry),t}
/**
   * Clone Properties
   *
   * @private
   * @param {Object} properties GeoJSON Properties
   * @returns {Object} cloned Properties
   */function cloneProperties(e){var t={};return e?(Object.keys(e).forEach((function(i){var r=e[i];"object"==typeof r?null===r?
// handle null
t[i]=null:Array.isArray(r)?
// handle Array
t[i]=r.map((function(e){return e})):
// handle generic Object
t[i]=cloneProperties(r):t[i]=r})),t):t}function cloneGeometry(e){var t={type:e.type};return e.bbox&&(t.bbox=e.bbox),"GeometryCollection"===e.type?(t.geometries=e.geometries.map((function(e){return cloneGeometry(e)})),t):(t.coordinates=deepSlice(e.coordinates),t)}
/**
   * Deep Slice coordinates
   *
   * @private
   * @param {Coordinates} coords Coordinates
   * @returns {Coordinates} all coordinates sliced
   */function deepSlice(e){var t=e;return"object"!=typeof t[0]?t.slice():t.map((function(e){return deepSlice(e)}))}
// http://en.wikipedia.org/wiki/Haversine_formula
// http://www.movable-type.co.uk/scripts/latlong.html
/**
   * Takes two {@link Point|points} and finds the geographic bearing between them,
   * i.e. the angle measured in degrees from the north line (0 degrees)
   *
   * @name bearing
   * @param {Coord} start starting Point
   * @param {Coord} end ending Point
   * @param {Object} [options={}] Optional parameters
   * @param {boolean} [options.final=false] calculates the final bearing if true
   * @returns {number} bearing in decimal degrees, between -180 and 180 degrees (positive clockwise)
   * @example
   * var point1 = turf.point([-75.343, 39.984]);
   * var point2 = turf.point([-75.534, 39.123]);
   *
   * var bearing = turf.bearing(point1, point2);
   *
   * //addToMap
   * var addToMap = [point1, point2]
   * point1.properties['marker-color'] = '#f00'
   * point2.properties['marker-color'] = '#0f0'
   * point1.properties.bearing = bearing
   */function bearing(e,t,i){
// Reverse calculation
if(void 0===i&&(i={}),!0===i.final)
/**
   * Calculates Final Bearing
   *
   * @private
   * @param {Coord} start starting Point
   * @param {Coord} end ending Point
   * @returns {number} bearing
   */
return function calculateFinalBearing(e,t){
// Swap start & end
var i=bearing(t,e);return i=(i+180)%360}
/**
   * Creates a {@link FeatureCollection} of 2-vertex {@link LineString} segments from a
   * {@link LineString|(Multi)LineString} or {@link Polygon|(Multi)Polygon}.
   *
   * @name lineSegment
   * @param {GeoJSON} geojson GeoJSON Polygon or LineString
   * @returns {FeatureCollection<LineString>} 2-vertex line segments
   * @example
   * var polygon = turf.polygon([[[-50, 5], [-40, -10], [-50, -10], [-40, 5], [-50, 5]]]);
   * var segments = turf.lineSegment(polygon);
   *
   * //addToMap
   * var addToMap = [polygon, segments]
   */(e,t);var r=getCoord(e),n=getCoord(t),o=degreesToRadians(r[0]),s=degreesToRadians(n[0]),l=degreesToRadians(r[1]),h=degreesToRadians(n[1]),u=Math.sin(s-o)*Math.cos(h),p=Math.cos(l)*Math.sin(h)-Math.sin(l)*Math.cos(h)*Math.cos(s-o);return function radiansToDegrees(e){return e%(2*Math.PI)*180/Math.PI}(Math.atan2(u,p))}function lineSegment(e){if(!e)throw new Error("geojson is required");var t=[];return flattenEach$1(e,(function(e){!
/**
   * Line Segment
   *
   * @private
   * @param {Feature<LineString|Polygon>} geojson Line or polygon feature
   * @param {Array} results push to results
   * @returns {void}
   */
function lineSegmentFeature(e,t){var i=[],r=e.geometry;if(null!==r){switch(r.type){case"Polygon":i=getCoords(r);break;case"LineString":i=[getCoords(r)]}i.forEach((function(i){var r=
/**
   * Create Segments from LineString coordinates
   *
   * @private
   * @param {Array<Array<number>>} coords LineString coordinates
   * @param {*} properties GeoJSON properties
   * @returns {Array<Feature<LineString>>} line segments
   */
function createSegments(e,t){var i=[];return e.reduce((function(e,r){var n=lineString([e,r],t);return n.bbox=
/**
   * Create BBox between two coordinates (faster than @turf/bbox)
   *
   * @private
   * @param {Array<number>} coords1 Point coordinate
   * @param {Array<number>} coords2 Point coordinate
   * @returns {BBox} [west, south, east, north]
   */
function bbox$1(e,t){var i=e[0],r=e[1],n=t[0],o=t[1];return[i<n?i:n,r<o?r:o,i>n?i:n,r>o?r:o]}(e,r),i.push(n),r})),i}(i,e.properties);r.forEach((function(e){e.id=t.length,t.push(e)}))}))}}(e,t)})),featureCollection$1(t)}var x={exports:{}};function quickselect(e,t,i,r,n){quickselectStep(e,t,i||0,r||e.length-1,n||defaultCompare)}function quickselectStep(e,t,i,r,n){for(;r>i;){if(r-i>600){var o=r-i+1,s=t-i+1,l=Math.log(o),h=.5*Math.exp(2*l/3),u=.5*Math.sqrt(l*h*(o-h)/o)*(s-o/2<0?-1:1);quickselectStep(e,t,Math.max(i,Math.floor(t-s*h/o+u)),Math.min(r,Math.floor(t+(o-s)*h/o+u)),n)}var p=e[t],c=i,d=r;for(swap(e,i,t),n(e[r],p)>0&&swap(e,i,r);c<d;){for(swap(e,c,d),c++,d--;n(e[c],p)<0;)c++;for(;n(e[d],p)>0;)d--}0===n(e[i],p)?swap(e,i,d):swap(e,++d,r),d<=t&&(i=d+1),t<=d&&(r=d-1)}}function swap(e,t,i){var r=e[t];e[t]=e[i],e[i]=r}function defaultCompare(e,t){return e<t?-1:e>t?1:0}function findItem(e,t,i){if(!i)return t.indexOf(e);for(let r=0;r<t.length;r++)if(i(e,t[r]))return r;return-1}
// calculate node's bbox from bboxes of its children
function calcBBox(e,t){distBBox(e,0,e.children.length,t,e)}
// min bounding rectangle of node children from k to p-1
function distBBox(e,t,i,r,n){n||(n=createNode(null)),n.minX=1/0,n.minY=1/0,n.maxX=-1/0,n.maxY=-1/0;for(let o=t;o<i;o++){const t=e.children[o];extend(n,e.leaf?r(t):t)}return n}function extend(e,t){return e.minX=Math.min(e.minX,t.minX),e.minY=Math.min(e.minY,t.minY),e.maxX=Math.max(e.maxX,t.maxX),e.maxY=Math.max(e.maxY,t.maxY),e}function compareNodeMinX(e,t){return e.minX-t.minX}function compareNodeMinY(e,t){return e.minY-t.minY}function bboxArea(e){return(e.maxX-e.minX)*(e.maxY-e.minY)}function bboxMargin(e){return e.maxX-e.minX+(e.maxY-e.minY)}function intersectionArea(e,t){const i=Math.max(e.minX,t.minX),r=Math.max(e.minY,t.minY),n=Math.min(e.maxX,t.maxX),o=Math.min(e.maxY,t.maxY);return Math.max(0,n-i)*Math.max(0,o-r)}function contains(e,t){return e.minX<=t.minX&&e.minY<=t.minY&&t.maxX<=e.maxX&&t.maxY<=e.maxY}function intersects$1(e,t){return t.minX<=e.maxX&&t.minY<=e.maxY&&t.maxX>=e.minX&&t.maxY>=e.minY}function createNode(e){return{children:e,height:1,leaf:!0,minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0}}
// sort an array so that items come in groups of n unsorted items, with groups sorted between each other;
// combines selection algorithm with binary divide & conquer approach
function multiSelect(e,t,i,r,n){const o=[t,i];for(;o.length;){if((i=o.pop())-(t=o.pop())<=r)continue;const s=t+Math.ceil((i-t)/r/2)*r;quickselect(e,s,t,i,n),o.push(t,s,s,i)}}var L=Object.freeze({__proto__:null,default:class RBush{constructor(e=9){
// max entries in a node is 9 by default; min node fill is 40% for best performance
this._maxEntries=Math.max(4,e),this._minEntries=Math.max(2,Math.ceil(.4*this._maxEntries)),this.clear()}all(){return this._all(this.data,[])}search(e){let t=this.data;const i=[];if(!intersects$1(e,t))return i;const r=this.toBBox,n=[];for(;t;){for(let o=0;o<t.children.length;o++){const s=t.children[o],l=t.leaf?r(s):s;intersects$1(e,l)&&(t.leaf?i.push(s):contains(e,l)?this._all(s,i):n.push(s))}t=n.pop()}return i}collides(e){let t=this.data;if(!intersects$1(e,t))return!1;const i=[];for(;t;){for(let r=0;r<t.children.length;r++){const n=t.children[r],o=t.leaf?this.toBBox(n):n;if(intersects$1(e,o)){if(t.leaf||contains(e,o))return!0;i.push(n)}}t=i.pop()}return!1}load(e){if(!e||!e.length)return this;if(e.length<this._minEntries){for(let t=0;t<e.length;t++)this.insert(e[t]);return this}
// recursively build the tree with the given data from scratch using OMT algorithm
let t=this._build(e.slice(),0,e.length-1,0);if(this.data.children.length)if(this.data.height===t.height)
// split root if trees have the same height
this._splitRoot(this.data,t);else{if(this.data.height<t.height){
// swap trees if inserted one is bigger
const e=this.data;this.data=t,t=e}
// insert the small tree into the large tree at appropriate level
this._insert(t,this.data.height-t.height-1,!0)}else
// save as is if tree is empty
this.data=t;return this}insert(e){return e&&this._insert(e,this.data.height-1),this}clear(){return this.data=createNode([]),this}remove(e,t){if(!e)return this;let i=this.data;const r=this.toBBox(e),n=[],o=[];let s,l,h;
// depth-first iterative tree traversal
for(;i||n.length;){if(i||(// go up
i=n.pop(),l=n[n.length-1],s=o.pop(),h=!0),i.leaf){// check current node
const r=findItem(e,i.children,t);if(-1!==r)
// item found, remove the item and condense tree upwards
return i.children.splice(r,1),n.push(i),this._condense(n),this}h||i.leaf||!contains(i,r)?l?(// go right
s++,i=l.children[s],h=!1):i=null:(// go down
n.push(i),o.push(s),s=0,l=i,i=i.children[0]);// nothing found
}return this}toBBox(e){return e}compareMinX(e,t){return e.minX-t.minX}compareMinY(e,t){return e.minY-t.minY}toJSON(){return this.data}fromJSON(e){return this.data=e,this}_all(e,t){const i=[];for(;e;)e.leaf?t.push(...e.children):i.push(...e.children),e=i.pop();return t}_build(e,t,i,r){const n=i-t+1;let o,s=this._maxEntries;if(n<=s)
// reached leaf level; return leaf
return o=createNode(e.slice(t,i+1)),calcBBox(o,this.toBBox),o;r||(
// target height of the bulk-loaded tree
r=Math.ceil(Math.log(n)/Math.log(s)),
// target number of root entries to maximize storage utilization
s=Math.ceil(n/Math.pow(s,r-1))),o=createNode([]),o.leaf=!1,o.height=r;
// split the items into M mostly square tiles
const l=Math.ceil(n/s),h=l*Math.ceil(Math.sqrt(s));multiSelect(e,t,i,h,this.compareMinX);for(let n=t;n<=i;n+=h){const t=Math.min(n+h-1,i);multiSelect(e,n,t,l,this.compareMinY);for(let i=n;i<=t;i+=l){const n=Math.min(i+l-1,t);
// pack each entry recursively
o.children.push(this._build(e,i,n,r-1))}}return calcBBox(o,this.toBBox),o}_chooseSubtree(e,t,i,r){for(;r.push(t),!t.leaf&&r.length-1!==i;){let i,r=1/0,s=1/0;for(let l=0;l<t.children.length;l++){const h=t.children[l],u=bboxArea(h),p=(n=e,o=h,(Math.max(o.maxX,n.maxX)-Math.min(o.minX,n.minX))*(Math.max(o.maxY,n.maxY)-Math.min(o.minY,n.minY))-u);
// choose entry with the least area enlargement
p<s?(s=p,r=u<r?u:r,i=h):p===s&&u<r&&(r=u,i=h)}t=i||t.children[0]}var n,o;return t}_insert(e,t,i){const r=i?e:this.toBBox(e),n=[],o=this._chooseSubtree(r,this.data,t,n);
// split on node overflow; propagate upwards if necessary
for(
// put the item into the node
o.children.push(e),extend(o,r);t>=0&&n[t].children.length>this._maxEntries;)this._split(n,t),t--;
// adjust bboxes along the insertion path
this._adjustParentBBoxes(r,n,t)}
// split overflowed node into two
_split(e,t){const i=e[t],r=i.children.length,n=this._minEntries;this._chooseSplitAxis(i,n,r);const o=this._chooseSplitIndex(i,n,r),s=createNode(i.children.splice(o,i.children.length-o));s.height=i.height,s.leaf=i.leaf,calcBBox(i,this.toBBox),calcBBox(s,this.toBBox),t?e[t-1].children.push(s):this._splitRoot(i,s)}_splitRoot(e,t){
// split root node
this.data=createNode([e,t]),this.data.height=e.height+1,this.data.leaf=!1,calcBBox(this.data,this.toBBox)}_chooseSplitIndex(e,t,i){let r,n=1/0,o=1/0;for(let s=t;s<=i-t;s++){const t=distBBox(e,0,s,this.toBBox),l=distBBox(e,s,i,this.toBBox),h=intersectionArea(t,l),u=bboxArea(t)+bboxArea(l);
// choose distribution with minimum overlap
h<n?(n=h,r=s,o=u<o?u:o):h===n&&u<o&&(o=u,r=s)}return r||i-t}
// sorts node children by the best axis for split
_chooseSplitAxis(e,t,i){const r=e.leaf?this.compareMinX:compareNodeMinX,n=e.leaf?this.compareMinY:compareNodeMinY;
// if total distributions margin value is minimal for x, sort by minX,
// otherwise it's already sorted by minY
this._allDistMargin(e,t,i,r)<this._allDistMargin(e,t,i,n)&&e.children.sort(r)}
// total margin of all possible split distributions where each node is at least m full
_allDistMargin(e,t,i,r){e.children.sort(r);const n=this.toBBox,o=distBBox(e,0,t,n),s=distBBox(e,i-t,i,n);let l=bboxMargin(o)+bboxMargin(s);for(let r=t;r<i-t;r++){const t=e.children[r];extend(o,e.leaf?n(t):t),l+=bboxMargin(o)}for(let r=i-t-1;r>=t;r--){const t=e.children[r];extend(s,e.leaf?n(t):t),l+=bboxMargin(s)}return l}_adjustParentBBoxes(e,t,i){
// adjust bboxes along the given tree path
for(let r=i;r>=0;r--)extend(t[r],e)}_condense(e){
// go through the path, removing empty nodes and updating bboxes
for(let t,i=e.length-1;i>=0;i--)0===e[i].children.length?i>0?(t=e[i-1].children,t.splice(t.indexOf(e[i]),1)):this.clear():calcBBox(e[i],this.toBBox)}}}),E=getAugmentedNamespace(L),R={};!function(e){
/**
  	 * Wraps a GeoJSON {@link Geometry} in a GeoJSON {@link Feature}.
  	 *
  	 * @name feature
  	 * @param {Geometry} geometry input geometry
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {Feature} a GeoJSON Feature
  	 * @example
  	 * var geometry = {
  	 *   "type": "Point",
  	 *   "coordinates": [110, 50]
  	 * };
  	 *
  	 * var feature = turf.feature(geometry);
  	 *
  	 * //=feature
  	 */
function feature(e,t,i){void 0===i&&(i={});var r={type:"Feature"};return(0===i.id||i.id)&&(r.id=i.id),i.bbox&&(r.bbox=i.bbox),r.properties=t||{},r.geometry=e,r}
/**
  	 * Creates a {@link Point} {@link Feature} from a Position.
  	 *
  	 * @name point
  	 * @param {Array<number>} coordinates longitude, latitude position (each in decimal degrees)
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {Feature<Point>} a Point feature
  	 * @example
  	 * var point = turf.point([-75.343, 39.984]);
  	 *
  	 * //=point
  	 */
function point(e,t,i){if(void 0===i&&(i={}),!e)throw new Error("coordinates is required");if(!Array.isArray(e))throw new Error("coordinates must be an Array");if(e.length<2)throw new Error("coordinates must be at least 2 numbers long");if(!isNumber(e[0])||!isNumber(e[1]))throw new Error("coordinates must contain numbers");return feature({type:"Point",coordinates:e},t,i)}
/**
  	 * Creates a {@link Polygon} {@link Feature} from an Array of LinearRings.
  	 *
  	 * @name polygon
  	 * @param {Array<Array<Array<number>>>} coordinates an array of LinearRings
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {Feature<Polygon>} Polygon Feature
  	 * @example
  	 * var polygon = turf.polygon([[[-5, 52], [-4, 56], [-2, 51], [-7, 54], [-5, 52]]], { name: 'poly1' });
  	 *
  	 * //=polygon
  	 */
function polygon(e,t,i){void 0===i&&(i={});for(var r=0,n=e;r<n.length;r++){var o=n[r];if(o.length<4)throw new Error("Each LinearRing of a Polygon must have 4 or more Positions.");for(var s=0;s<o[o.length-1].length;s++)
// Check if first point of Polygon contains two numbers
if(o[o.length-1][s]!==o[0][s])throw new Error("First and last Position are not equivalent.")}return feature({type:"Polygon",coordinates:e},t,i)}
/**
  	 * Creates a {@link LineString} {@link Feature} from an Array of Positions.
  	 *
  	 * @name lineString
  	 * @param {Array<Array<number>>} coordinates an array of Positions
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {Feature<LineString>} LineString Feature
  	 * @example
  	 * var linestring1 = turf.lineString([[-24, 63], [-23, 60], [-25, 65], [-20, 69]], {name: 'line 1'});
  	 * var linestring2 = turf.lineString([[-14, 43], [-13, 40], [-15, 45], [-10, 49]], {name: 'line 2'});
  	 *
  	 * //=linestring1
  	 * //=linestring2
  	 */
function lineString(e,t,i){if(void 0===i&&(i={}),e.length<2)throw new Error("coordinates must be an array of two or more positions");return feature({type:"LineString",coordinates:e},t,i)}
/**
  	 * Takes one or more {@link Feature|Features} and creates a {@link FeatureCollection}.
  	 *
  	 * @name featureCollection
  	 * @param {Feature[]} features input features
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {FeatureCollection} FeatureCollection of Features
  	 * @example
  	 * var locationA = turf.point([-75.343, 39.984], {name: 'Location A'});
  	 * var locationB = turf.point([-75.833, 39.284], {name: 'Location B'});
  	 * var locationC = turf.point([-75.534, 39.123], {name: 'Location C'});
  	 *
  	 * var collection = turf.featureCollection([
  	 *   locationA,
  	 *   locationB,
  	 *   locationC
  	 * ]);
  	 *
  	 * //=collection
  	 */
function featureCollection(e,t){void 0===t&&(t={});var i={type:"FeatureCollection"};return t.id&&(i.id=t.id),t.bbox&&(i.bbox=t.bbox),i.features=e,i}
/**
  	 * Creates a {@link Feature<MultiLineString>} based on a
  	 * coordinate array. Properties can be added optionally.
  	 *
  	 * @name multiLineString
  	 * @param {Array<Array<Array<number>>>} coordinates an array of LineStrings
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {Feature<MultiLineString>} a MultiLineString feature
  	 * @throws {Error} if no coordinates are passed
  	 * @example
  	 * var multiLine = turf.multiLineString([[[0,0],[10,10]]]);
  	 *
  	 * //=multiLine
  	 */
function multiLineString(e,t,i){return void 0===i&&(i={}),feature({type:"MultiLineString",coordinates:e},t,i)}
/**
  	 * Creates a {@link Feature<MultiPoint>} based on a
  	 * coordinate array. Properties can be added optionally.
  	 *
  	 * @name multiPoint
  	 * @param {Array<Array<number>>} coordinates an array of Positions
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {Feature<MultiPoint>} a MultiPoint feature
  	 * @throws {Error} if no coordinates are passed
  	 * @example
  	 * var multiPt = turf.multiPoint([[0,0],[10,10]]);
  	 *
  	 * //=multiPt
  	 */
function multiPoint(e,t,i){return void 0===i&&(i={}),feature({type:"MultiPoint",coordinates:e},t,i)}
/**
  	 * Creates a {@link Feature<MultiPolygon>} based on a
  	 * coordinate array. Properties can be added optionally.
  	 *
  	 * @name multiPolygon
  	 * @param {Array<Array<Array<Array<number>>>>} coordinates an array of Polygons
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {Feature<MultiPolygon>} a multipolygon feature
  	 * @throws {Error} if no coordinates are passed
  	 * @example
  	 * var multiPoly = turf.multiPolygon([[[[0,0],[0,10],[10,10],[10,0],[0,0]]]]);
  	 *
  	 * //=multiPoly
  	 *
  	 */
function multiPolygon(e,t,i){return void 0===i&&(i={}),feature({type:"MultiPolygon",coordinates:e},t,i)}
/**
  	 * Convert a distance measurement (assuming a spherical Earth) from radians to a more friendly unit.
  	 * Valid units: miles, nauticalmiles, inches, yards, meters, metres, kilometers, centimeters, feet
  	 *
  	 * @name radiansToLength
  	 * @param {number} radians in radians across the sphere
  	 * @param {string} [units="kilometers"] can be degrees, radians, miles, inches, yards, metres,
  	 * meters, kilometres, kilometers.
  	 * @returns {number} distance
  	 */
function radiansToLength(t,i){void 0===i&&(i="kilometers");var r=e.factors[i];if(!r)throw new Error(i+" units is invalid");return t*r}
/**
  	 * Convert a distance measurement (assuming a spherical Earth) from a real-world unit into radians
  	 * Valid units: miles, nauticalmiles, inches, yards, meters, metres, kilometers, centimeters, feet
  	 *
  	 * @name lengthToRadians
  	 * @param {number} distance in real units
  	 * @param {string} [units="kilometers"] can be degrees, radians, miles, inches, yards, metres,
  	 * meters, kilometres, kilometers.
  	 * @returns {number} radians
  	 */
function lengthToRadians(t,i){void 0===i&&(i="kilometers");var r=e.factors[i];if(!r)throw new Error(i+" units is invalid");return t/r}
/**
  	 * Converts an angle in radians to degrees
  	 *
  	 * @name radiansToDegrees
  	 * @param {number} radians angle in radians
  	 * @returns {number} degrees between 0 and 360 degrees
  	 */
function radiansToDegrees(e){return 180*(e%(2*Math.PI))/Math.PI}
/**
  	 * isNumber
  	 *
  	 * @param {*} num Number to validate
  	 * @returns {boolean} true/false
  	 * @example
  	 * turf.isNumber(123)
  	 * //=true
  	 * turf.isNumber('foo')
  	 * //=false
  	 */
function isNumber(e){return!isNaN(e)&&null!==e&&!Array.isArray(e)}Object.defineProperty(e,"__esModule",{value:!0}),
/**
  	 * @module helpers
  	 */
/**
  	 * Earth Radius used with the Harvesine formula and approximates using a spherical (non-ellipsoid) Earth.
  	 *
  	 * @memberof helpers
  	 * @type {number}
  	 */
e.earthRadius=6371008.8,
/**
  	 * Unit of measurement factors using a spherical (non-ellipsoid) earth radius.
  	 *
  	 * @memberof helpers
  	 * @type {Object}
  	 */
e.factors={centimeters:100*e.earthRadius,centimetres:100*e.earthRadius,degrees:e.earthRadius/111325,feet:3.28084*e.earthRadius,inches:39.37*e.earthRadius,kilometers:e.earthRadius/1e3,kilometres:e.earthRadius/1e3,meters:e.earthRadius,metres:e.earthRadius,miles:e.earthRadius/1609.344,millimeters:1e3*e.earthRadius,millimetres:1e3*e.earthRadius,nauticalmiles:e.earthRadius/1852,radians:1,yards:1.0936*e.earthRadius},
/**
  	 * Units of measurement factors based on 1 meter.
  	 *
  	 * @memberof helpers
  	 * @type {Object}
  	 */
e.unitsFactors={centimeters:100,centimetres:100,degrees:1/111325,feet:3.28084,inches:39.37,kilometers:.001,kilometres:.001,meters:1,metres:1,miles:1/1609.344,millimeters:1e3,millimetres:1e3,nauticalmiles:1/1852,radians:1/e.earthRadius,yards:1.0936133},
/**
  	 * Area of measurement factors based on 1 square meter.
  	 *
  	 * @memberof helpers
  	 * @type {Object}
  	 */
e.areaFactors={acres:247105e-9,centimeters:1e4,centimetres:1e4,feet:10.763910417,hectares:1e-4,inches:1550.003100006,kilometers:1e-6,kilometres:1e-6,meters:1,metres:1,miles:386e-9,millimeters:1e6,millimetres:1e6,yards:1.195990046},e.feature=feature,e.geometry=
/**
  	 * Creates a GeoJSON {@link Geometry} from a Geometry string type & coordinates.
  	 * For GeometryCollection type use `helpers.geometryCollection`
  	 *
  	 * @name geometry
  	 * @param {string} type Geometry Type
  	 * @param {Array<any>} coordinates Coordinates
  	 * @param {Object} [options={}] Optional Parameters
  	 * @returns {Geometry} a GeoJSON Geometry
  	 * @example
  	 * var type = "Point";
  	 * var coordinates = [110, 50];
  	 * var geometry = turf.geometry(type, coordinates);
  	 * // => geometry
  	 */
function geometry(e,t,i){switch(e){case"Point":return point(t).geometry;case"LineString":return lineString(t).geometry;case"Polygon":return polygon(t).geometry;case"MultiPoint":return multiPoint(t).geometry;case"MultiLineString":return multiLineString(t).geometry;case"MultiPolygon":return multiPolygon(t).geometry;default:throw new Error(e+" is invalid")}},e.point=point,e.points=
/**
  	 * Creates a {@link Point} {@link FeatureCollection} from an Array of Point coordinates.
  	 *
  	 * @name points
  	 * @param {Array<Array<number>>} coordinates an array of Points
  	 * @param {Object} [properties={}] Translate these properties to each Feature
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north]
  	 * associated with the FeatureCollection
  	 * @param {string|number} [options.id] Identifier associated with the FeatureCollection
  	 * @returns {FeatureCollection<Point>} Point Feature
  	 * @example
  	 * var points = turf.points([
  	 *   [-75, 39],
  	 *   [-80, 45],
  	 *   [-78, 50]
  	 * ]);
  	 *
  	 * //=points
  	 */
function points(e,t,i){return void 0===i&&(i={}),featureCollection(e.map((function(e){return point(e,t)})),i)},e.polygon=polygon,e.polygons=
/**
  	 * Creates a {@link Polygon} {@link FeatureCollection} from an Array of Polygon coordinates.
  	 *
  	 * @name polygons
  	 * @param {Array<Array<Array<Array<number>>>>} coordinates an array of Polygon coordinates
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the FeatureCollection
  	 * @returns {FeatureCollection<Polygon>} Polygon FeatureCollection
  	 * @example
  	 * var polygons = turf.polygons([
  	 *   [[[-5, 52], [-4, 56], [-2, 51], [-7, 54], [-5, 52]]],
  	 *   [[[-15, 42], [-14, 46], [-12, 41], [-17, 44], [-15, 42]]],
  	 * ]);
  	 *
  	 * //=polygons
  	 */
function polygons(e,t,i){return void 0===i&&(i={}),featureCollection(e.map((function(e){return polygon(e,t)})),i)},e.lineString=lineString,e.lineStrings=
/**
  	 * Creates a {@link LineString} {@link FeatureCollection} from an Array of LineString coordinates.
  	 *
  	 * @name lineStrings
  	 * @param {Array<Array<Array<number>>>} coordinates an array of LinearRings
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north]
  	 * associated with the FeatureCollection
  	 * @param {string|number} [options.id] Identifier associated with the FeatureCollection
  	 * @returns {FeatureCollection<LineString>} LineString FeatureCollection
  	 * @example
  	 * var linestrings = turf.lineStrings([
  	 *   [[-24, 63], [-23, 60], [-25, 65], [-20, 69]],
  	 *   [[-14, 43], [-13, 40], [-15, 45], [-10, 49]]
  	 * ]);
  	 *
  	 * //=linestrings
  	 */
function lineStrings(e,t,i){return void 0===i&&(i={}),featureCollection(e.map((function(e){return lineString(e,t)})),i)},e.featureCollection=featureCollection,e.multiLineString=multiLineString,e.multiPoint=multiPoint,e.multiPolygon=multiPolygon,e.geometryCollection=
/**
  	 * Creates a {@link Feature<GeometryCollection>} based on a
  	 * coordinate array. Properties can be added optionally.
  	 *
  	 * @name geometryCollection
  	 * @param {Array<Geometry>} geometries an array of GeoJSON Geometries
  	 * @param {Object} [properties={}] an Object of key-value pairs to add as properties
  	 * @param {Object} [options={}] Optional Parameters
  	 * @param {Array<number>} [options.bbox] Bounding Box Array [west, south, east, north] associated with the Feature
  	 * @param {string|number} [options.id] Identifier associated with the Feature
  	 * @returns {Feature<GeometryCollection>} a GeoJSON GeometryCollection Feature
  	 * @example
  	 * var pt = turf.geometry("Point", [100, 0]);
  	 * var line = turf.geometry("LineString", [[101, 0], [102, 1]]);
  	 * var collection = turf.geometryCollection([pt, line]);
  	 *
  	 * // => collection
  	 */
function geometryCollection(e,t,i){return void 0===i&&(i={}),feature({type:"GeometryCollection",geometries:e},t,i)},e.round=
/**
  	 * Round number to precision
  	 *
  	 * @param {number} num Number
  	 * @param {number} [precision=0] Precision
  	 * @returns {number} rounded number
  	 * @example
  	 * turf.round(120.4321)
  	 * //=120
  	 *
  	 * turf.round(120.4321, 2)
  	 * //=120.43
  	 */
function round(e,t){if(void 0===t&&(t=0),t&&!(t>=0))throw new Error("precision must be a positive number");var i=Math.pow(10,t||0);return Math.round(e*i)/i},e.radiansToLength=radiansToLength,e.lengthToRadians=lengthToRadians,e.lengthToDegrees=
/**
  	 * Convert a distance measurement (assuming a spherical Earth) from a real-world unit into degrees
  	 * Valid units: miles, nauticalmiles, inches, yards, meters, metres, centimeters, kilometres, feet
  	 *
  	 * @name lengthToDegrees
  	 * @param {number} distance in real units
  	 * @param {string} [units="kilometers"] can be degrees, radians, miles, inches, yards, metres,
  	 * meters, kilometres, kilometers.
  	 * @returns {number} degrees
  	 */
function lengthToDegrees(e,t){return radiansToDegrees(lengthToRadians(e,t))},e.bearingToAzimuth=
/**
  	 * Converts any bearing angle from the north line direction (positive clockwise)
  	 * and returns an angle between 0-360 degrees (positive clockwise), 0 being the north line
  	 *
  	 * @name bearingToAzimuth
  	 * @param {number} bearing angle, between -180 and +180 degrees
  	 * @returns {number} angle between 0 and 360 degrees
  	 */
function bearingToAzimuth(e){var t=e%360;return t<0&&(t+=360),t},e.radiansToDegrees=radiansToDegrees,e.degreesToRadians=
/**
  	 * Converts an angle in degrees to radians
  	 *
  	 * @name degreesToRadians
  	 * @param {number} degrees angle between 0 and 360 degrees
  	 * @returns {number} angle in radians
  	 */
function degreesToRadians(e){return e%360*Math.PI/180},e.convertLength=
/**
  	 * Converts a length to the requested unit.
  	 * Valid units: miles, nauticalmiles, inches, yards, meters, metres, kilometers, centimeters, feet
  	 *
  	 * @param {number} length to be converted
  	 * @param {Units} [originalUnit="kilometers"] of the length
  	 * @param {Units} [finalUnit="kilometers"] returned unit
  	 * @returns {number} the converted length
  	 */
function convertLength(e,t,i){if(void 0===t&&(t="kilometers"),void 0===i&&(i="kilometers"),!(e>=0))throw new Error("length must be a positive number");return radiansToLength(lengthToRadians(e,t),i)},e.convertArea=
/**
  	 * Converts a area to the requested unit.
  	 * Valid units: kilometers, kilometres, meters, metres, centimetres, millimeters, acres, miles, yards, feet, inches, hectares
  	 * @param {number} area to be converted
  	 * @param {Units} [originalUnit="meters"] of the distance
  	 * @param {Units} [finalUnit="kilometers"] returned unit
  	 * @returns {number} the converted area
  	 */
function convertArea(t,i,r){if(void 0===i&&(i="meters"),void 0===r&&(r="kilometers"),!(t>=0))throw new Error("area must be a positive number");var n=e.areaFactors[i];if(!n)throw new Error("invalid original units");var o=e.areaFactors[r];if(!o)throw new Error("invalid final units");return t/n*o},e.isNumber=isNumber,e.isObject=
/**
  	 * isObject
  	 *
  	 * @param {*} input variable to validate
  	 * @returns {boolean} true/false
  	 * @example
  	 * turf.isObject({elevation: 10})
  	 * //=true
  	 * turf.isObject('foo')
  	 * //=false
  	 */
function isObject(e){return!!e&&e.constructor===Object},e.validateBBox=
/**
  	 * Validate BBox
  	 *
  	 * @private
  	 * @param {Array<number>} bbox BBox to validate
  	 * @returns {void}
  	 * @throws Error if BBox is not valid
  	 * @example
  	 * validateBBox([-180, -40, 110, 50])
  	 * //=OK
  	 * validateBBox([-180, -40])
  	 * //=Error
  	 * validateBBox('Foo')
  	 * //=Error
  	 * validateBBox(5)
  	 * //=Error
  	 * validateBBox(null)
  	 * //=Error
  	 * validateBBox(undefined)
  	 * //=Error
  	 */
function validateBBox(e){if(!e)throw new Error("bbox is required");if(!Array.isArray(e))throw new Error("bbox must be an Array");if(4!==e.length&&6!==e.length)throw new Error("bbox must be an Array of 4 or 6 numbers");e.forEach((function(e){if(!isNumber(e))throw new Error("bbox must only contain numbers")}))},e.validateId=
/**
  	 * Validate Id
  	 *
  	 * @private
  	 * @param {string|number} id Id to validate
  	 * @returns {void}
  	 * @throws Error if Id is not valid
  	 * @example
  	 * validateId([-180, -40, 110, 50])
  	 * //=Error
  	 * validateId([-180, -40])
  	 * //=Error
  	 * validateId('Foo')
  	 * //=OK
  	 * validateId(5)
  	 * //=OK
  	 * validateId(null)
  	 * //=Error
  	 * validateId(undefined)
  	 * //=Error
  	 */
function validateId(e){if(!e)throw new Error("id is required");if(-1===["string","number"].indexOf(typeof e))throw new Error("id must be a number or a string")}}(R);var B={};Object.defineProperty(B,"__esModule",{value:!0});var V=R;
/**
   * Callback for coordEach
   *
   * @callback coordEachCallback
   * @param {Array<number>} currentCoord The current coordinate being processed.
   * @param {number} coordIndex The current index of the coordinate being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed.
   * @param {number} geometryIndex The current index of the Geometry being processed.
   */
/**
   * Iterate over coordinates in any GeoJSON object, similar to Array.forEach()
   *
   * @name coordEach
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentCoord, coordIndex, featureIndex, multiFeatureIndex)
   * @param {boolean} [excludeWrapCoord=false] whether or not to include the final coordinate of LinearRings that wraps the ring in its iteration.
   * @returns {void}
   * @example
   * var features = turf.featureCollection([
   *   turf.point([26, 37], {"foo": "bar"}),
   *   turf.point([36, 53], {"hello": "world"})
   * ]);
   *
   * turf.coordEach(features, function (currentCoord, coordIndex, featureIndex, multiFeatureIndex, geometryIndex) {
   *   //=currentCoord
   *   //=coordIndex
   *   //=featureIndex
   *   //=multiFeatureIndex
   *   //=geometryIndex
   * });
   */function coordEach(e,t,i){
// Handles null Geometry -- Skips this GeoJSON
if(null!==e)
// This logic may look a little weird. The reason why it is that way
// is because it's trying to be fast. GeoJSON supports multiple kinds
// of objects at its root: FeatureCollection, Features, Geometries.
// This function has the responsibility of handling all of them, and that
// means that some of the `for` loops you see below actually just don't apply
// to certain inputs. For instance, if you give this just a
// Point geometry, then both loops are short-circuited and all we do
// is gradually rename the input until it's called 'geometry'.
// This also aims to allocate as few resources as possible: just a
// few numbers and booleans, rather than any temporary arrays as would
// be required with the normalization approach.
for(var r,n,o,s,l,h,u,p,c=0,d=0,y=e.type,f="FeatureCollection"===y,m="Feature"===y,g=f?e.features.length:1,v=0;v<g;v++){l=(p=!!(u=f?e.features[v].geometry:m?e.geometry:e)&&"GeometryCollection"===u.type)?u.geometries.length:1;for(var P=0;P<l;P++){var _=0,w=0;
// Handles null Geometry -- Skips this geometry
if(null!==(s=p?u.geometries[P]:u)){h=s.coordinates;var T=s.type;switch(c=!i||"Polygon"!==T&&"MultiPolygon"!==T?0:1,T){case null:break;case"Point":if(!1===t(h,d,v,_,w))return!1;d++,_++;break;case"LineString":case"MultiPoint":for(r=0;r<h.length;r++){if(!1===t(h[r],d,v,_,w))return!1;d++,"MultiPoint"===T&&_++}"LineString"===T&&_++;break;case"Polygon":case"MultiLineString":for(r=0;r<h.length;r++){for(n=0;n<h[r].length-c;n++){if(!1===t(h[r][n],d,v,_,w))return!1;d++}"MultiLineString"===T&&_++,"Polygon"===T&&w++}"Polygon"===T&&_++;break;case"MultiPolygon":for(r=0;r<h.length;r++){for(w=0,n=0;n<h[r].length;n++){for(o=0;o<h[r][n].length-c;o++){if(!1===t(h[r][n][o],d,v,_,w))return!1;d++}w++}_++}break;case"GeometryCollection":for(r=0;r<s.geometries.length;r++)if(!1===coordEach(s.geometries[r],t,i))return!1;break;default:throw new Error("Unknown Geometry Type")}}}}}
/**
   * Callback for coordReduce
   *
   * The first time the callback function is called, the values provided as arguments depend
   * on whether the reduce method has an initialValue argument.
   *
   * If an initialValue is provided to the reduce method:
   *  - The previousValue argument is initialValue.
   *  - The currentValue argument is the value of the first element present in the array.
   *
   * If an initialValue is not provided:
   *  - The previousValue argument is the value of the first element present in the array.
   *  - The currentValue argument is the value of the second element present in the array.
   *
   * @callback coordReduceCallback
   * @param {*} previousValue The accumulated value previously returned in the last invocation
   * of the callback, or initialValue, if supplied.
   * @param {Array<number>} currentCoord The current coordinate being processed.
   * @param {number} coordIndex The current index of the coordinate being processed.
   * Starts at index 0, if an initialValue is provided, and at index 1 otherwise.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed.
   * @param {number} geometryIndex The current index of the Geometry being processed.
   */
/**
   * Reduce coordinates in any GeoJSON object, similar to Array.reduce()
   *
   * @name coordReduce
   * @param {FeatureCollection|Geometry|Feature} geojson any GeoJSON object
   * @param {Function} callback a method that takes (previousValue, currentCoord, coordIndex)
   * @param {*} [initialValue] Value to use as the first argument to the first call of the callback.
   * @param {boolean} [excludeWrapCoord=false] whether or not to include the final coordinate of LinearRings that wraps the ring in its iteration.
   * @returns {*} The value that results from the reduction.
   * @example
   * var features = turf.featureCollection([
   *   turf.point([26, 37], {"foo": "bar"}),
   *   turf.point([36, 53], {"hello": "world"})
   * ]);
   *
   * turf.coordReduce(features, function (previousValue, currentCoord, coordIndex, featureIndex, multiFeatureIndex, geometryIndex) {
   *   //=previousValue
   *   //=currentCoord
   *   //=coordIndex
   *   //=featureIndex
   *   //=multiFeatureIndex
   *   //=geometryIndex
   *   return currentCoord;
   * });
   */
/**
   * Callback for propEach
   *
   * @callback propEachCallback
   * @param {Object} currentProperties The current Properties being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   */
/**
   * Iterate over properties in any GeoJSON object, similar to Array.forEach()
   *
   * @name propEach
   * @param {FeatureCollection|Feature} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentProperties, featureIndex)
   * @returns {void}
   * @example
   * var features = turf.featureCollection([
   *     turf.point([26, 37], {foo: 'bar'}),
   *     turf.point([36, 53], {hello: 'world'})
   * ]);
   *
   * turf.propEach(features, function (currentProperties, featureIndex) {
   *   //=currentProperties
   *   //=featureIndex
   * });
   */
function propEach(e,t){var i;switch(e.type){case"FeatureCollection":for(i=0;i<e.features.length&&!1!==t(e.features[i].properties,i);i++);break;case"Feature":t(e.properties,0)}}
/**
   * Callback for propReduce
   *
   * The first time the callback function is called, the values provided as arguments depend
   * on whether the reduce method has an initialValue argument.
   *
   * If an initialValue is provided to the reduce method:
   *  - The previousValue argument is initialValue.
   *  - The currentValue argument is the value of the first element present in the array.
   *
   * If an initialValue is not provided:
   *  - The previousValue argument is the value of the first element present in the array.
   *  - The currentValue argument is the value of the second element present in the array.
   *
   * @callback propReduceCallback
   * @param {*} previousValue The accumulated value previously returned in the last invocation
   * of the callback, or initialValue, if supplied.
   * @param {*} currentProperties The current Properties being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   */
/**
   * Reduce properties in any GeoJSON object into a single value,
   * similar to how Array.reduce works. However, in this case we lazily run
   * the reduction, so an array of all properties is unnecessary.
   *
   * @name propReduce
   * @param {FeatureCollection|Feature} geojson any GeoJSON object
   * @param {Function} callback a method that takes (previousValue, currentProperties, featureIndex)
   * @param {*} [initialValue] Value to use as the first argument to the first call of the callback.
   * @returns {*} The value that results from the reduction.
   * @example
   * var features = turf.featureCollection([
   *     turf.point([26, 37], {foo: 'bar'}),
   *     turf.point([36, 53], {hello: 'world'})
   * ]);
   *
   * turf.propReduce(features, function (previousValue, currentProperties, featureIndex) {
   *   //=previousValue
   *   //=currentProperties
   *   //=featureIndex
   *   return currentProperties
   * });
   */
/**
   * Callback for featureEach
   *
   * @callback featureEachCallback
   * @param {Feature<any>} currentFeature The current Feature being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   */
/**
   * Iterate over features in any GeoJSON object, similar to
   * Array.forEach.
   *
   * @name featureEach
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentFeature, featureIndex)
   * @returns {void}
   * @example
   * var features = turf.featureCollection([
   *   turf.point([26, 37], {foo: 'bar'}),
   *   turf.point([36, 53], {hello: 'world'})
   * ]);
   *
   * turf.featureEach(features, function (currentFeature, featureIndex) {
   *   //=currentFeature
   *   //=featureIndex
   * });
   */
function featureEach$1(e,t){if("Feature"===e.type)t(e,0);else if("FeatureCollection"===e.type)for(var i=0;i<e.features.length&&!1!==t(e.features[i],i);i++);}
/**
   * Callback for featureReduce
   *
   * The first time the callback function is called, the values provided as arguments depend
   * on whether the reduce method has an initialValue argument.
   *
   * If an initialValue is provided to the reduce method:
   *  - The previousValue argument is initialValue.
   *  - The currentValue argument is the value of the first element present in the array.
   *
   * If an initialValue is not provided:
   *  - The previousValue argument is the value of the first element present in the array.
   *  - The currentValue argument is the value of the second element present in the array.
   *
   * @callback featureReduceCallback
   * @param {*} previousValue The accumulated value previously returned in the last invocation
   * of the callback, or initialValue, if supplied.
   * @param {Feature} currentFeature The current Feature being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   */
/**
   * Reduce features in any GeoJSON object, similar to Array.reduce().
   *
   * @name featureReduce
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (previousValue, currentFeature, featureIndex)
   * @param {*} [initialValue] Value to use as the first argument to the first call of the callback.
   * @returns {*} The value that results from the reduction.
   * @example
   * var features = turf.featureCollection([
   *   turf.point([26, 37], {"foo": "bar"}),
   *   turf.point([36, 53], {"hello": "world"})
   * ]);
   *
   * turf.featureReduce(features, function (previousValue, currentFeature, featureIndex) {
   *   //=previousValue
   *   //=currentFeature
   *   //=featureIndex
   *   return currentFeature
   * });
   */
/**
   * Callback for geomEach
   *
   * @callback geomEachCallback
   * @param {Geometry} currentGeometry The current Geometry being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {Object} featureProperties The current Feature Properties being processed.
   * @param {Array<number>} featureBBox The current Feature BBox being processed.
   * @param {number|string} featureId The current Feature Id being processed.
   */
/**
   * Iterate over each geometry in any GeoJSON object, similar to Array.forEach()
   *
   * @name geomEach
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentGeometry, featureIndex, featureProperties, featureBBox, featureId)
   * @returns {void}
   * @example
   * var features = turf.featureCollection([
   *     turf.point([26, 37], {foo: 'bar'}),
   *     turf.point([36, 53], {hello: 'world'})
   * ]);
   *
   * turf.geomEach(features, function (currentGeometry, featureIndex, featureProperties, featureBBox, featureId) {
   *   //=currentGeometry
   *   //=featureIndex
   *   //=featureProperties
   *   //=featureBBox
   *   //=featureId
   * });
   */
function geomEach(e,t){var i,r,n,o,s,l,h,u,p,c,d=0,y="FeatureCollection"===e.type,f="Feature"===e.type,m=y?e.features.length:1;
// This logic may look a little weird. The reason why it is that way
// is because it's trying to be fast. GeoJSON supports multiple kinds
// of objects at its root: FeatureCollection, Features, Geometries.
// This function has the responsibility of handling all of them, and that
// means that some of the `for` loops you see below actually just don't apply
// to certain inputs. For instance, if you give this just a
// Point geometry, then both loops are short-circuited and all we do
// is gradually rename the input until it's called 'geometry'.

// This also aims to allocate as few resources as possible: just a
// few numbers and booleans, rather than any temporary arrays as would
// be required with the normalization approach.
for(i=0;i<m;i++){for(l=y?e.features[i].geometry:f?e.geometry:e,u=y?e.features[i].properties:f?e.properties:{},p=y?e.features[i].bbox:f?e.bbox:void 0,c=y?e.features[i].id:f?e.id:void 0,s=(h=!!l&&"GeometryCollection"===l.type)?l.geometries.length:1,n=0;n<s;n++)
// Handle null Geometry
if(null!==(o=h?l.geometries[n]:l))switch(o.type){case"Point":case"LineString":case"MultiPoint":case"Polygon":case"MultiLineString":case"MultiPolygon":if(!1===t(o,d,u,p,c))return!1;break;case"GeometryCollection":for(r=0;r<o.geometries.length;r++)if(!1===t(o.geometries[r],d,u,p,c))return!1;break;default:throw new Error("Unknown Geometry Type")}else if(!1===t(null,d,u,p,c))return!1;
// Only increase `featureIndex` per each feature
d++}}
/**
   * Callback for geomReduce
   *
   * The first time the callback function is called, the values provided as arguments depend
   * on whether the reduce method has an initialValue argument.
   *
   * If an initialValue is provided to the reduce method:
   *  - The previousValue argument is initialValue.
   *  - The currentValue argument is the value of the first element present in the array.
   *
   * If an initialValue is not provided:
   *  - The previousValue argument is the value of the first element present in the array.
   *  - The currentValue argument is the value of the second element present in the array.
   *
   * @callback geomReduceCallback
   * @param {*} previousValue The accumulated value previously returned in the last invocation
   * of the callback, or initialValue, if supplied.
   * @param {Geometry} currentGeometry The current Geometry being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {Object} featureProperties The current Feature Properties being processed.
   * @param {Array<number>} featureBBox The current Feature BBox being processed.
   * @param {number|string} featureId The current Feature Id being processed.
   */
/**
   * Reduce geometry in any GeoJSON object, similar to Array.reduce().
   *
   * @name geomReduce
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (previousValue, currentGeometry, featureIndex, featureProperties, featureBBox, featureId)
   * @param {*} [initialValue] Value to use as the first argument to the first call of the callback.
   * @returns {*} The value that results from the reduction.
   * @example
   * var features = turf.featureCollection([
   *     turf.point([26, 37], {foo: 'bar'}),
   *     turf.point([36, 53], {hello: 'world'})
   * ]);
   *
   * turf.geomReduce(features, function (previousValue, currentGeometry, featureIndex, featureProperties, featureBBox, featureId) {
   *   //=previousValue
   *   //=currentGeometry
   *   //=featureIndex
   *   //=featureProperties
   *   //=featureBBox
   *   //=featureId
   *   return currentGeometry
   * });
   */
/**
   * Callback for flattenEach
   *
   * @callback flattenEachCallback
   * @param {Feature} currentFeature The current flattened feature being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed.
   */
/**
   * Iterate over flattened features in any GeoJSON object, similar to
   * Array.forEach.
   *
   * @name flattenEach
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (currentFeature, featureIndex, multiFeatureIndex)
   * @example
   * var features = turf.featureCollection([
   *     turf.point([26, 37], {foo: 'bar'}),
   *     turf.multiPoint([[40, 30], [36, 53]], {hello: 'world'})
   * ]);
   *
   * turf.flattenEach(features, function (currentFeature, featureIndex, multiFeatureIndex) {
   *   //=currentFeature
   *   //=featureIndex
   *   //=multiFeatureIndex
   * });
   */
function flattenEach(e,t){geomEach(e,(function(e,i,r,n,o){
// Callback for single geometry
var s,l=null===e?null:e.type;switch(l){case null:case"Point":case"LineString":case"Polygon":return!1!==t(V.feature(e,r,{bbox:n,id:o}),i,0)&&void 0}
// Callback for multi-geometry
switch(l){case"MultiPoint":s="Point";break;case"MultiLineString":s="LineString";break;case"MultiPolygon":s="Polygon"}for(var h=0;h<e.coordinates.length;h++){var u={type:s,coordinates:e.coordinates[h]};if(!1===t(V.feature(u,r),i,h))return!1}}))}
/**
   * Callback for flattenReduce
   *
   * The first time the callback function is called, the values provided as arguments depend
   * on whether the reduce method has an initialValue argument.
   *
   * If an initialValue is provided to the reduce method:
   *  - The previousValue argument is initialValue.
   *  - The currentValue argument is the value of the first element present in the array.
   *
   * If an initialValue is not provided:
   *  - The previousValue argument is the value of the first element present in the array.
   *  - The currentValue argument is the value of the second element present in the array.
   *
   * @callback flattenReduceCallback
   * @param {*} previousValue The accumulated value previously returned in the last invocation
   * of the callback, or initialValue, if supplied.
   * @param {Feature} currentFeature The current Feature being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed.
   */
/**
   * Reduce flattened features in any GeoJSON object, similar to Array.reduce().
   *
   * @name flattenReduce
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @param {Function} callback a method that takes (previousValue, currentFeature, featureIndex, multiFeatureIndex)
   * @param {*} [initialValue] Value to use as the first argument to the first call of the callback.
   * @returns {*} The value that results from the reduction.
   * @example
   * var features = turf.featureCollection([
   *     turf.point([26, 37], {foo: 'bar'}),
   *     turf.multiPoint([[40, 30], [36, 53]], {hello: 'world'})
   * ]);
   *
   * turf.flattenReduce(features, function (previousValue, currentFeature, featureIndex, multiFeatureIndex) {
   *   //=previousValue
   *   //=currentFeature
   *   //=featureIndex
   *   //=multiFeatureIndex
   *   return currentFeature
   * });
   */
/**
   * Callback for segmentEach
   *
   * @callback segmentEachCallback
   * @param {Feature<LineString>} currentSegment The current Segment being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed.
   * @param {number} geometryIndex The current index of the Geometry being processed.
   * @param {number} segmentIndex The current index of the Segment being processed.
   * @returns {void}
   */
/**
   * Iterate over 2-vertex line segment in any GeoJSON object, similar to Array.forEach()
   * (Multi)Point geometries do not contain segments therefore they are ignored during this operation.
   *
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON
   * @param {Function} callback a method that takes (currentSegment, featureIndex, multiFeatureIndex, geometryIndex, segmentIndex)
   * @returns {void}
   * @example
   * var polygon = turf.polygon([[[-50, 5], [-40, -10], [-50, -10], [-40, 5], [-50, 5]]]);
   *
   * // Iterate over GeoJSON by 2-vertex segments
   * turf.segmentEach(polygon, function (currentSegment, featureIndex, multiFeatureIndex, geometryIndex, segmentIndex) {
   *   //=currentSegment
   *   //=featureIndex
   *   //=multiFeatureIndex
   *   //=geometryIndex
   *   //=segmentIndex
   * });
   *
   * // Calculate the total number of segments
   * var total = 0;
   * turf.segmentEach(polygon, function () {
   *     total++;
   * });
   */
function segmentEach(e,t){flattenEach(e,(function(e,i,r){var n=0;
// Exclude null Geometries
if(e.geometry){
// (Multi)Point geometries do not contain segments therefore they are ignored during this operation.
var o=e.geometry.type;if("Point"!==o&&"MultiPoint"!==o){
// Generate 2-vertex line segments
var s,l=0,h=0,u=0;return!1!==coordEach(e,(function(o,p,c,d,y){
// Simulating a meta.coordReduce() since `reduce` operations cannot be stopped by returning `false`
if(void 0===s||i>l||d>h||y>u)return s=o,l=i,h=d,u=y,void(n=0);var f=V.lineString([s,o],e.properties);if(!1===t(f,i,r,y,n))return!1;n++,s=o}))&&void 0}}}))}
/**
   * Callback for segmentReduce
   *
   * The first time the callback function is called, the values provided as arguments depend
   * on whether the reduce method has an initialValue argument.
   *
   * If an initialValue is provided to the reduce method:
   *  - The previousValue argument is initialValue.
   *  - The currentValue argument is the value of the first element present in the array.
   *
   * If an initialValue is not provided:
   *  - The previousValue argument is the value of the first element present in the array.
   *  - The currentValue argument is the value of the second element present in the array.
   *
   * @callback segmentReduceCallback
   * @param {*} previousValue The accumulated value previously returned in the last invocation
   * of the callback, or initialValue, if supplied.
   * @param {Feature<LineString>} currentSegment The current Segment being processed.
   * @param {number} featureIndex The current index of the Feature being processed.
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed.
   * @param {number} geometryIndex The current index of the Geometry being processed.
   * @param {number} segmentIndex The current index of the Segment being processed.
   */
/**
   * Reduce 2-vertex line segment in any GeoJSON object, similar to Array.reduce()
   * (Multi)Point geometries do not contain segments therefore they are ignored during this operation.
   *
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON
   * @param {Function} callback a method that takes (previousValue, currentSegment, currentIndex)
   * @param {*} [initialValue] Value to use as the first argument to the first call of the callback.
   * @returns {void}
   * @example
   * var polygon = turf.polygon([[[-50, 5], [-40, -10], [-50, -10], [-40, 5], [-50, 5]]]);
   *
   * // Iterate over GeoJSON by 2-vertex segments
   * turf.segmentReduce(polygon, function (previousSegment, currentSegment, featureIndex, multiFeatureIndex, geometryIndex, segmentIndex) {
   *   //= previousSegment
   *   //= currentSegment
   *   //= featureIndex
   *   //= multiFeatureIndex
   *   //= geometryIndex
   *   //= segmentIndex
   *   return currentSegment
   * });
   *
   * // Calculate the total number of segments
   * var initialValue = 0
   * var total = turf.segmentReduce(polygon, function (previousValue) {
   *     previousValue++;
   *     return previousValue;
   * }, initialValue);
   */
/**
   * Callback for lineEach
   *
   * @callback lineEachCallback
   * @param {Feature<LineString>} currentLine The current LineString|LinearRing being processed
   * @param {number} featureIndex The current index of the Feature being processed
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed
   * @param {number} geometryIndex The current index of the Geometry being processed
   */
/**
   * Iterate over line or ring coordinates in LineString, Polygon, MultiLineString, MultiPolygon Features or Geometries,
   * similar to Array.forEach.
   *
   * @name lineEach
   * @param {Geometry|Feature<LineString|Polygon|MultiLineString|MultiPolygon>} geojson object
   * @param {Function} callback a method that takes (currentLine, featureIndex, multiFeatureIndex, geometryIndex)
   * @example
   * var multiLine = turf.multiLineString([
   *   [[26, 37], [35, 45]],
   *   [[36, 53], [38, 50], [41, 55]]
   * ]);
   *
   * turf.lineEach(multiLine, function (currentLine, featureIndex, multiFeatureIndex, geometryIndex) {
   *   //=currentLine
   *   //=featureIndex
   *   //=multiFeatureIndex
   *   //=geometryIndex
   * });
   */
function lineEach(e,t){
// validation
if(!e)throw new Error("geojson is required");flattenEach(e,(function(e,i,r){if(null!==e.geometry){var n=e.geometry.type,o=e.geometry.coordinates;switch(n){case"LineString":if(!1===t(e,i,r,0,0))return!1;break;case"Polygon":for(var s=0;s<o.length;s++)if(!1===t(V.lineString(o[s],e.properties),i,r,s))return!1}}}))}
/**
   * Callback for lineReduce
   *
   * The first time the callback function is called, the values provided as arguments depend
   * on whether the reduce method has an initialValue argument.
   *
   * If an initialValue is provided to the reduce method:
   *  - The previousValue argument is initialValue.
   *  - The currentValue argument is the value of the first element present in the array.
   *
   * If an initialValue is not provided:
   *  - The previousValue argument is the value of the first element present in the array.
   *  - The currentValue argument is the value of the second element present in the array.
   *
   * @callback lineReduceCallback
   * @param {*} previousValue The accumulated value previously returned in the last invocation
   * of the callback, or initialValue, if supplied.
   * @param {Feature<LineString>} currentLine The current LineString|LinearRing being processed.
   * @param {number} featureIndex The current index of the Feature being processed
   * @param {number} multiFeatureIndex The current index of the Multi-Feature being processed
   * @param {number} geometryIndex The current index of the Geometry being processed
   */
/**
   * Reduce features in any GeoJSON object, similar to Array.reduce().
   *
   * @name lineReduce
   * @param {Geometry|Feature<LineString|Polygon|MultiLineString|MultiPolygon>} geojson object
   * @param {Function} callback a method that takes (previousValue, currentLine, featureIndex, multiFeatureIndex, geometryIndex)
   * @param {*} [initialValue] Value to use as the first argument to the first call of the callback.
   * @returns {*} The value that results from the reduction.
   * @example
   * var multiPoly = turf.multiPolygon([
   *   turf.polygon([[[12,48],[2,41],[24,38],[12,48]], [[9,44],[13,41],[13,45],[9,44]]]),
   *   turf.polygon([[[5, 5], [0, 0], [2, 2], [4, 4], [5, 5]]])
   * ]);
   *
   * turf.lineReduce(multiPoly, function (previousValue, currentLine, featureIndex, multiFeatureIndex, geometryIndex) {
   *   //=previousValue
   *   //=currentLine
   *   //=featureIndex
   *   //=multiFeatureIndex
   *   //=geometryIndex
   *   return currentLine
   * });
   */B.coordAll=
/**
   * Get all coordinates from any GeoJSON object.
   *
   * @name coordAll
   * @param {FeatureCollection|Feature|Geometry} geojson any GeoJSON object
   * @returns {Array<Array<number>>} coordinate position array
   * @example
   * var features = turf.featureCollection([
   *   turf.point([26, 37], {foo: 'bar'}),
   *   turf.point([36, 53], {hello: 'world'})
   * ]);
   *
   * var coords = turf.coordAll(features);
   * //= [[26, 37], [36, 53]]
   */
function coordAll(e){var t=[];return coordEach(e,(function(e){t.push(e)})),t},B.coordEach=coordEach,B.coordReduce=function coordReduce(e,t,i,r){var n=i;return coordEach(e,(function(e,r,o,s,l){n=0===r&&void 0===i?e:t(n,e,r,o,s,l)}),r),n},B.featureEach=featureEach$1,B.featureReduce=function featureReduce(e,t,i){var r=i;return featureEach$1(e,(function(e,n){r=0===n&&void 0===i?e:t(r,e,n)})),r},B.findPoint=
/**
   * Finds a particular Point from a GeoJSON using `@turf/meta` indexes.
   *
   * Negative indexes are permitted.
   *
   * @param {FeatureCollection|Feature|Geometry} geojson Any GeoJSON Feature or Geometry
   * @param {Object} [options={}] Optional parameters
   * @param {number} [options.featureIndex=0] Feature Index
   * @param {number} [options.multiFeatureIndex=0] Multi-Feature Index
   * @param {number} [options.geometryIndex=0] Geometry Index
   * @param {number} [options.coordIndex=0] Coord Index
   * @param {Object} [options.properties={}] Translate Properties to output Point
   * @param {BBox} [options.bbox={}] Translate BBox to output Point
   * @param {number|string} [options.id={}] Translate Id to output Point
   * @returns {Feature<Point>} 2-vertex GeoJSON Feature Point
   * @example
   * var multiLine = turf.multiLineString([
   *     [[10, 10], [50, 30], [30, 40]],
   *     [[-10, -10], [-50, -30], [-30, -40]]
   * ]);
   *
   * // First Segment (defaults are 0)
   * turf.findPoint(multiLine);
   * // => Feature<Point<[10, 10]>>
   *
   * // First Segment of the 2nd Multi-Feature
   * turf.findPoint(multiLine, {multiFeatureIndex: 1});
   * // => Feature<Point<[-10, -10]>>
   *
   * // Last Segment of last Multi-Feature
   * turf.findPoint(multiLine, {multiFeatureIndex: -1, coordIndex: -1});
   * // => Feature<Point<[-30, -40]>>
   */
function findPoint(e,t){if(
// Optional Parameters
t=t||{},!V.isObject(t))throw new Error("options is invalid");var i,r=t.featureIndex||0,n=t.multiFeatureIndex||0,o=t.geometryIndex||0,s=t.coordIndex||0,l=t.properties;switch(e.type){case"FeatureCollection":r<0&&(r=e.features.length+r),l=l||e.features[r].properties,i=e.features[r].geometry;break;case"Feature":l=l||e.properties,i=e.geometry;break;case"Point":case"MultiPoint":return null;case"LineString":case"Polygon":case"MultiLineString":case"MultiPolygon":i=e;break;default:throw new Error("geojson is invalid")}
// Find Coord Index
if(null===i)return null;var h=i.coordinates;switch(i.type){case"Point":return V.point(h,l,t);case"MultiPoint":return n<0&&(n=h.length+n),V.point(h[n],l,t);case"LineString":return s<0&&(s=h.length+s),V.point(h[s],l,t);case"Polygon":return o<0&&(o=h.length+o),s<0&&(s=h[o].length+s),V.point(h[o][s],l,t);case"MultiLineString":return n<0&&(n=h.length+n),s<0&&(s=h[n].length+s),V.point(h[n][s],l,t);case"MultiPolygon":return n<0&&(n=h.length+n),o<0&&(o=h[n].length+o),s<0&&(s=h[n][o].length-s),V.point(h[n][o][s],l,t)}throw new Error("geojson is invalid")},B.findSegment=
/**
   * Finds a particular 2-vertex LineString Segment from a GeoJSON using `@turf/meta` indexes.
   *
   * Negative indexes are permitted.
   * Point & MultiPoint will always return null.
   *
   * @param {FeatureCollection|Feature|Geometry} geojson Any GeoJSON Feature or Geometry
   * @param {Object} [options={}] Optional parameters
   * @param {number} [options.featureIndex=0] Feature Index
   * @param {number} [options.multiFeatureIndex=0] Multi-Feature Index
   * @param {number} [options.geometryIndex=0] Geometry Index
   * @param {number} [options.segmentIndex=0] Segment Index
   * @param {Object} [options.properties={}] Translate Properties to output LineString
   * @param {BBox} [options.bbox={}] Translate BBox to output LineString
   * @param {number|string} [options.id={}] Translate Id to output LineString
   * @returns {Feature<LineString>} 2-vertex GeoJSON Feature LineString
   * @example
   * var multiLine = turf.multiLineString([
   *     [[10, 10], [50, 30], [30, 40]],
   *     [[-10, -10], [-50, -30], [-30, -40]]
   * ]);
   *
   * // First Segment (defaults are 0)
   * turf.findSegment(multiLine);
   * // => Feature<LineString<[[10, 10], [50, 30]]>>
   *
   * // First Segment of 2nd Multi Feature
   * turf.findSegment(multiLine, {multiFeatureIndex: 1});
   * // => Feature<LineString<[[-10, -10], [-50, -30]]>>
   *
   * // Last Segment of Last Multi Feature
   * turf.findSegment(multiLine, {multiFeatureIndex: -1, segmentIndex: -1});
   * // => Feature<LineString<[[-50, -30], [-30, -40]]>>
   */
function findSegment(e,t){if(
// Optional Parameters
t=t||{},!V.isObject(t))throw new Error("options is invalid");var i,r=t.featureIndex||0,n=t.multiFeatureIndex||0,o=t.geometryIndex||0,s=t.segmentIndex||0,l=t.properties;switch(e.type){case"FeatureCollection":r<0&&(r=e.features.length+r),l=l||e.features[r].properties,i=e.features[r].geometry;break;case"Feature":l=l||e.properties,i=e.geometry;break;case"Point":case"MultiPoint":return null;case"LineString":case"Polygon":case"MultiLineString":case"MultiPolygon":i=e;break;default:throw new Error("geojson is invalid")}
// Find SegmentIndex
if(null===i)return null;var h=i.coordinates;switch(i.type){case"Point":case"MultiPoint":return null;case"LineString":return s<0&&(s=h.length+s-1),V.lineString([h[s],h[s+1]],l,t);case"Polygon":return o<0&&(o=h.length+o),s<0&&(s=h[o].length+s-1),V.lineString([h[o][s],h[o][s+1]],l,t);case"MultiLineString":return n<0&&(n=h.length+n),s<0&&(s=h[n].length+s-1),V.lineString([h[n][s],h[n][s+1]],l,t);case"MultiPolygon":return n<0&&(n=h.length+n),o<0&&(o=h[n].length+o),s<0&&(s=h[n][o].length-s-1),V.lineString([h[n][o][s],h[n][o][s+1]],l,t)}throw new Error("geojson is invalid")},B.flattenEach=flattenEach,B.flattenReduce=function flattenReduce(e,t,i){var r=i;return flattenEach(e,(function(e,n,o){r=0===n&&0===o&&void 0===i?e:t(r,e,n,o)})),r},B.geomEach=geomEach,B.geomReduce=function geomReduce(e,t,i){var r=i;return geomEach(e,(function(e,n,o,s,l){r=0===n&&void 0===i?e:t(r,e,n,o,s,l)})),r},B.lineEach=lineEach,B.lineReduce=function lineReduce(e,t,i){var r=i;return lineEach(e,(function(e,n,o,s){r=0===n&&void 0===i?e:t(r,e,n,o,s)})),r},B.propEach=propEach,B.propReduce=function propReduce(e,t,i){var r=i;return propEach(e,(function(e,n){r=0===n&&void 0===i?e:t(r,e,n)})),r},B.segmentEach=segmentEach,B.segmentReduce=function segmentReduce(e,t,i){var r=i,n=!1;return segmentEach(e,(function(e,o,s,l,h){r=!1===n&&void 0===i?e:t(r,e,o,s,l,h),n=!0})),r};var H={};Object.defineProperty(H,"__esModule",{value:!0});var N=B;
/**
   * Takes a set of features, calculates the bbox of all input features, and returns a bounding box.
   *
   * @name bbox
   * @param {GeoJSON} geojson any GeoJSON object
   * @returns {BBox} bbox extent in [minX, minY, maxX, maxY] order
   * @example
   * var line = turf.lineString([[-74, 40], [-78, 42], [-82, 35]]);
   * var bbox = turf.bbox(line);
   * var bboxPolygon = turf.bboxPolygon(bbox);
   *
   * //addToMap
   * var addToMap = [line, bboxPolygon]
   */function bbox(e){var t=[1/0,1/0,-1/0,-1/0];return N.coordEach(e,(function(e){t[0]>e[0]&&(t[0]=e[0]),t[1]>e[1]&&(t[1]=e[1]),t[2]<e[0]&&(t[2]=e[0]),t[3]<e[1]&&(t[3]=e[1])})),t}bbox.default=bbox,H.default=bbox;var U=E,G=R,W=B,j=H.default,$=W.featureEach;W.coordEach;var z=G.featureCollection;
/**
   * GeoJSON implementation of [RBush](https://github.com/mourner/rbush#rbush) spatial index.
   *
   * @name rbush
   * @param {number} [maxEntries=9] defines the maximum number of entries in a tree node. 9 (used by default) is a
   * reasonable choice for most applications. Higher value means faster insertion and slower search, and vice versa.
   * @returns {RBush} GeoJSON RBush
   * @example
   * var geojsonRbush = require('geojson-rbush').default;
   * var tree = geojsonRbush();
   */function geojsonRbush(e){var t=new U(e);
/**
       * [insert](https://github.com/mourner/rbush#data-format)
       *
       * @param {Feature} feature insert single GeoJSON Feature
       * @returns {RBush} GeoJSON RBush
       * @example
       * var poly = turf.polygon([[[-78, 41], [-67, 41], [-67, 48], [-78, 48], [-78, 41]]]);
       * tree.insert(poly)
       */return t.insert=function(e){if("Feature"!==e.type)throw new Error("invalid feature");return e.bbox=e.bbox?e.bbox:j(e),U.prototype.insert.call(this,e)},
/**
       * [load](https://github.com/mourner/rbush#bulk-inserting-data)
       *
       * @param {FeatureCollection|Array<Feature>} features load entire GeoJSON FeatureCollection
       * @returns {RBush} GeoJSON RBush
       * @example
       * var polys = turf.polygons([
       *     [[[-78, 41], [-67, 41], [-67, 48], [-78, 48], [-78, 41]]],
       *     [[[-93, 32], [-83, 32], [-83, 39], [-93, 39], [-93, 32]]]
       * ]);
       * tree.load(polys);
       */
t.load=function(e){var t=[];
// Load an Array of Features
return Array.isArray(e)?e.forEach((function(e){if("Feature"!==e.type)throw new Error("invalid features");e.bbox=e.bbox?e.bbox:j(e),t.push(e)})):
// Load a FeatureCollection
$(e,(function(e){if("Feature"!==e.type)throw new Error("invalid features");e.bbox=e.bbox?e.bbox:j(e),t.push(e)})),U.prototype.load.call(this,t)},
/**
       * [remove](https://github.com/mourner/rbush#removing-data)
       *
       * @param {Feature} feature remove single GeoJSON Feature
       * @param {Function} equals Pass a custom equals function to compare by value for removal.
       * @returns {RBush} GeoJSON RBush
       * @example
       * var poly = turf.polygon([[[-78, 41], [-67, 41], [-67, 48], [-78, 48], [-78, 41]]]);
       *
       * tree.remove(poly);
       */
t.remove=function(e,t){if("Feature"!==e.type)throw new Error("invalid feature");return e.bbox=e.bbox?e.bbox:j(e),U.prototype.remove.call(this,e,t)},
/**
       * [clear](https://github.com/mourner/rbush#removing-data)
       *
       * @returns {RBush} GeoJSON Rbush
       * @example
       * tree.clear()
       */
t.clear=function(){return U.prototype.clear.call(this)},
/**
       * [search](https://github.com/mourner/rbush#search)
       *
       * @param {BBox|FeatureCollection|Feature} geojson search with GeoJSON
       * @returns {FeatureCollection} all features that intersects with the given GeoJSON.
       * @example
       * var poly = turf.polygon([[[-78, 41], [-67, 41], [-67, 48], [-78, 48], [-78, 41]]]);
       *
       * tree.search(poly);
       */
t.search=function(e){var t=U.prototype.search.call(this,this.toBBox(e));return z(t)},
/**
       * [collides](https://github.com/mourner/rbush#collisions)
       *
       * @param {BBox|FeatureCollection|Feature} geojson collides with GeoJSON
       * @returns {boolean} true if there are any items intersecting the given GeoJSON, otherwise false.
       * @example
       * var poly = turf.polygon([[[-78, 41], [-67, 41], [-67, 48], [-78, 48], [-78, 41]]]);
       *
       * tree.collides(poly);
       */
t.collides=function(e){return U.prototype.collides.call(this,this.toBBox(e))},
/**
       * [all](https://github.com/mourner/rbush#search)
       *
       * @returns {FeatureCollection} all the features in RBush
       * @example
       * tree.all()
       */
t.all=function(){var e=U.prototype.all.call(this);return z(e)},
/**
       * [toJSON](https://github.com/mourner/rbush#export-and-import)
       *
       * @returns {any} export data as JSON object
       * @example
       * var exported = tree.toJSON()
       */
t.toJSON=function(){return U.prototype.toJSON.call(this)},
/**
       * [fromJSON](https://github.com/mourner/rbush#export-and-import)
       *
       * @param {any} json import previously exported data
       * @returns {RBush} GeoJSON RBush
       * @example
       * var exported = {
       *   "children": [
       *     {
       *       "type": "Feature",
       *       "geometry": {
       *         "type": "Point",
       *         "coordinates": [110, 50]
       *       },
       *       "properties": {},
       *       "bbox": [110, 50, 110, 50]
       *     }
       *   ],
       *   "height": 1,
       *   "leaf": true,
       *   "minX": 110,
       *   "minY": 50,
       *   "maxX": 110,
       *   "maxY": 50
       * }
       * tree.fromJSON(exported)
       */
t.fromJSON=function(e){return U.prototype.fromJSON.call(this,e)},
/**
       * Converts GeoJSON to {minX, minY, maxX, maxY} schema
       *
       * @private
       * @param {BBox|FeatureCollection|Feature} geojson feature(s) to retrieve BBox from
       * @returns {Object} converted to {minX, minY, maxX, maxY}
       */
t.toBBox=function(e){var t;if(e.bbox)t=e.bbox;else if(Array.isArray(e)&&4===e.length)t=e;else if(Array.isArray(e)&&6===e.length)t=[e[0],e[1],e[3],e[4]];else if("Feature"===e.type)t=j(e);else{if("FeatureCollection"!==e.type)throw new Error("invalid geojson");t=j(e)}return{minX:t[0],minY:t[1],maxX:t[2],maxY:t[3]}},t}x.exports=geojsonRbush,x.exports.default=geojsonRbush;var q=getDefaultExportFromCjs(x.exports);
/**
   * Takes any LineString or Polygon GeoJSON and returns the intersecting point(s).
   *
   * @name lineIntersect
   * @param {GeoJSON} line1 any LineString or Polygon
   * @param {GeoJSON} line2 any LineString or Polygon
   * @returns {FeatureCollection<Point>} point(s) that intersect both
   * @example
   * var line1 = turf.lineString([[126, -11], [129, -21]]);
   * var line2 = turf.lineString([[123, -18], [131, -14]]);
   * var intersects = turf.lineIntersect(line1, line2);
   *
   * //addToMap
   * var addToMap = [line1, line2, intersects]
   */
function lineIntersect(e,t){var i={},r=[];if(
// First, normalize geometries to features
// Then, handle simple 2-vertex segments
"LineString"===e.type&&(e=feature(e)),"LineString"===t.type&&(t=feature(t)),"Feature"===e.type&&"Feature"===t.type&&null!==e.geometry&&null!==t.geometry&&"LineString"===e.geometry.type&&"LineString"===t.geometry.type&&2===e.geometry.coordinates.length&&2===t.geometry.coordinates.length){var n=intersects(e,t);return n&&r.push(n),featureCollection$1(r)}
// Handles complex GeoJSON Geometries
var o=q();return o.load(lineSegment(t)),featureEach$2(lineSegment(e),(function(e){featureEach$2(o.search(e),(function(t){var n=intersects(e,t);if(n){
// prevent duplicate points https://github.com/Turfjs/turf/issues/688
var o=getCoords(n).join(",");i[o]||(i[o]=!0,r.push(n))}}))})),featureCollection$1(r)}
/**
   * Find a point that intersects LineStrings with two coordinates each
   *
   * @private
   * @param {Feature<LineString>} line1 GeoJSON LineString (Must only contain 2 coordinates)
   * @param {Feature<LineString>} line2 GeoJSON LineString (Must only contain 2 coordinates)
   * @returns {Feature<Point>} intersecting GeoJSON Point
   */function intersects(e,t){var i=getCoords(e),r=getCoords(t);if(2!==i.length)throw new Error("<intersects> line1 must only contain 2 coordinates");if(2!==r.length)throw new Error("<intersects> line2 must only contain 2 coordinates");var n=i[0][0],o=i[0][1],s=i[1][0],l=i[1][1],h=r[0][0],u=r[0][1],p=r[1][0],c=r[1][1],d=(c-u)*(s-n)-(p-h)*(l-o),y=(p-h)*(o-u)-(c-u)*(n-h),f=(s-n)*(o-u)-(l-o)*(n-h);if(0===d)return null;var m=y/d,g=f/d;return m>=0&&m<=1&&g>=0&&g<=1?point([n+m*(s-n),o+m*(l-o)]):null}
// https://en.wikipedia.org/wiki/Rhumb_line
/**
   * Returns the destination {@link Point} having travelled the given distance along a Rhumb line from the
   * origin Point with the (varant) given bearing.
   *
   * @name rhumbDestination
   * @param {Coord} origin starting point
   * @param {number} distance distance from the starting point
   * @param {number} bearing varant bearing angle ranging from -180 to 180 degrees from north
   * @param {Object} [options={}] Optional parameters
   * @param {string} [options.units='kilometers'] can be degrees, radians, miles, or kilometers
   * @param {Object} [options.properties={}] translate properties to destination point
   * @returns {Feature<Point>} Destination point.
   * @example
   * var pt = turf.point([-75.343, 39.984], {"marker-color": "F00"});
   * var distance = 50;
   * var bearing = 90;
   * var options = {units: 'miles'};
   *
   * var destination = turf.rhumbDestination(pt, distance, bearing, options);
   *
   * //addToMap
   * var addToMap = [pt, destination]
   * destination.properties['marker-color'] = '#00F';
   */function rhumbDestination(t,i,r,n){void 0===n&&(n={});var o=i<0,s=convertLength(Math.abs(i),n.units,"meters");o&&(s=-Math.abs(s));var l=getCoord(t),h=
/**
   * Returns the destination point having travelled along a rhumb line from origin point the given
   * distance on the  given bearing.
   * Adapted from Geodesy: http://www.movable-type.co.uk/scripts/latlong.html#rhumblines
   *
   * @private
   * @param   {Array<number>} origin - point
   * @param   {number} distance - Distance travelled, in same units as earth radius (default: metres).
   * @param   {number} bearing - Bearing in degrees from north.
   * @param   {number} [radius=6371e3] - (Mean) radius of earth (defaults to radius in metres).
   * @returns {Array<number>} Destination point.
   */
function calculateRhumbDestination(t,i,r,n){
// φ => phi
// λ => lambda
// ψ => psi
// Δ => Delta
// δ => delta
// θ => theta
n=void 0===n?e:Number(n);var o=i/n,s=t[0]*Math.PI/180,l=degreesToRadians(t[1]),h=degreesToRadians(r),u=o*Math.cos(h),p=l+u;// angular distance in radians
// check for some daft bugger going past the pole, normalise latitude if so
Math.abs(p)>Math.PI/2&&(p=p>0?Math.PI-p:-Math.PI-p);var c=Math.log(Math.tan(p/2+Math.PI/4)/Math.tan(l/2+Math.PI/4)),d=Math.abs(c)>1e-11?u/c:Math.cos(l),y=o*Math.sin(h)/d;
// E-W course becomes ill-conditioned with 0/0
return[(180*(s+y)/Math.PI+540)%360-180,180*p/Math.PI];// normalise to −180..+180°
}
/**
   * Moves any geojson Feature or Geometry of a specified distance along a Rhumb Line
   * on the provided direction angle.
   *
   * @name transformTranslate
   * @param {GeoJSON} geojson object to be translated
   * @param {number} distance length of the motion; negative values determine motion in opposite direction
   * @param {number} direction of the motion; angle from North in decimal degrees, positive clockwise
   * @param {Object} [options={}] Optional parameters
   * @param {string} [options.units='kilometers'] in which `distance` will be express; miles, kilometers, degrees, or radians
   * @param {number} [options.zTranslation=0] length of the vertical motion, same unit of distance
   * @param {boolean} [options.mutate=false] allows GeoJSON input to be mutated (significant performance increase if true)
   * @returns {GeoJSON} the translated GeoJSON object
   * @example
   * var poly = turf.polygon([[[0,29],[3.5,29],[2.5,32],[0,29]]]);
   * var translatedPoly = turf.transformTranslate(poly, 100, 35);
   *
   * //addToMap
   * var addToMap = [poly, translatedPoly];
   * translatedPoly.properties = {stroke: '#F00', 'stroke-width': 4};
   */(l,s,r);
// compensate the crossing of the 180th meridian (https://macwright.org/2016/09/26/the-180th-meridian.html)
// solution from https://github.com/mapbox/mapbox-gl-js/issues/3250#issuecomment-294887678
return h[0]+=h[0]-l[0]>180?-360:l[0]-h[0]>180?360:0,point(h,n.properties)}function transformTranslate(e,t,i,r){if(!function isObject$3(e){return!!e&&e.constructor===Object}(
// Optional parameters
r=r||{}))throw new Error("options is invalid");var n=r.units,o=r.zTranslation,s=r.mutate;
// Input validation
if(!e)throw new Error("geojson is required");if(null==t||isNaN(t))throw new Error("distance is required");if(o&&"number"!=typeof o&&isNaN(o))throw new Error("zTranslation is not a number");
// Shortcut no-motion
if(o=void 0!==o?o:0,0===t&&0===o)return e;if(null==i||isNaN(i))throw new Error("direction is required");
// Invert with negative distances
return t<0&&(t=-t,i+=180),
// Clone geojson to avoid side effects
!1!==s&&void 0!==s||(e=clone(e)),
// Translate each coordinate
coordEach$1(e,(function(e){var r=getCoords(rhumbDestination(e,t,i,{units:n}));e[0]=r[0],e[1]=r[1],o&&3===e.length&&(e[2]+=o)})),e}var Y={TOP_LEFT:Symbol(0),TOP_RIGHT:Symbol(1),BOTTOM_LEFT:Symbol(2),BOTTOM_RIGHT:Symbol(3),TOP:Symbol(4),BOTTOM:Symbol(5),LEFT:Symbol(6),RIGHT:Symbol(7),CENTER:Symbol(8)},X=_defineProperty(_defineProperty(_defineProperty(_defineProperty({},m,{width:40,height:40,pixelSize:40,pointUrl:void 0,anchor:Y.BOTTOM,text:void 0,color:"black",opacity:1,fontSize:14,fontWeight:"normal",fontFamily:"Microsoft YaHei",backgroundColor:void 0,backgroundOpacity:1,pointVisible:!0,displayMode:w.BASE_TO_ALTITUDE,allowPick:!0,altitude:0,
// 设置海拔高度，（在当前位置点的高度上，相加？）
markerOffset:[],
// Marker的偏移
rotation:0,scale:[1,1],
// 宽度和高度的倍数
animations:[],customerMessage:{},gltfScale:[10,10,10],gltfRotation:[0,0,0],gltfTranslation:[0,0,0],data:"",modelFolder:"",pointDepthTest:!1,backCulling:void 0,lightingModel:0}),g,{lineWidth:5,lineColor:"brown",lineOpacity:1,dashArray:[10,1],lineVisible:!0,displayMode:w.BASE_TO_ALTITUDE,allowPick:!0,animations:[],customerMessage:{},lineDepthTest:!1,texRepeat:[5,0],
// 纹理重复次数，第一个值为横向重复次数，第二个值为纵向重复次数，取值大于0
textureDirection:"right",
// 纹理流动方向，取值：left,right,up,down,
textureSpeed:10,
// 流动纹理速度,取值范围：1-10
textureRotation:0,
// 纹理旋转角度，取值范围：0-360
lineDrawType:"lineLayer",
// lineLayer:标识lineLayer矢量绘制， linePrimitive: 标识primitive绘制线
gapDistance:.5,lineShowType:"lineDefaultColor",
// 静态线纹理参数
lineTextureUrl:"http://192.168.152.123/minemapapi/v4.0.0/assets/arrow1.png",lineTextureRepeat:[10,1],lineTextureOpacity:1,lineTextureRotation:0,lineTextureRotationCenter:[.5,.5],lineTextureOffset:[0,0],
// 虚线参数
lineDashColor:"red",lineDashOpacity:1,
// 流线材质
lineTrailColor:"red",lineTrailSpeed:1,lineTrailOpacity:1,
// OD线
lineODColor:"red",lineODSpeed:1,lineODTopColor:"blue",lineODOpacity:1,
// 呼吸线
lineFlickerColor:"red",lineFlickerOpacity:1,lineFlickerSpeed:1,
// 发光线
lineGlowPower:.25,lineGlowTaperPower:1,lineGlowColor:"red",lineGlowOpacity:1,
// 流动纹理
lineTextureFlowBaseTextureUrl:"http://192.168.152.123/minemapapi/v4.0.0/assets/arrow1.png",lineTextureFlowRepeat:[15,1],lineTextureFlowSpeed:1,lineTextureFlowOpacity:1}),v,{strokeVisible:!0,strokeWidth:1,strokeColor:"brown",strokeOpacity:1,strokeDashArray:[10,1],fillColor:"red",fillOpacity:1,fillTexture:void 0,textureRepeat:void 0,fillVisible:!0,fillExtrude:!1,extrudedHeight:void 0,displayMode:w.BASE_TO_ALTITUDE,allowPick:!0,extrusionBase:0,extrusionHeight:200,fillDrawType:"fillLayer",
// fillLayer:标识fillLayer矢量绘制，extrusionLayer:标识extrusionLayer矢量绘制 polygonPrimitive: 标识primitive绘制面
animations:[],customerMessage:{},fillDepthTest:!1,strokeDepthTest:!1,fillShowType:"fillDefaultColor",
// radarScan: 扫描，diffusingRing： 扩散环，  polygonTexture： 填充纹理、 fillDefaultColor: 填充颜色
radarScanSpeed:1,radarScanColor:"red",radarScanOpacity:1,diffusingRingSpeed:1,diffusingRingColor:"red",diffusingRingOpacity:1}),P,{strokeVisible:!0,strokeColor:"darkblue",strokeOpacity:1,fillColor:"blue",fillOpacity:1,wallTextureUrl:void 0,wallTextureFlowUrl:void 0,fillVisible:!0,height:400,bottomAlign:!1,
//底部对齐
texRepeat:[5,0],
// 纹理重复次数，第一个值为横向重复次数，第二个值为纵向重复次数，取值大于0
textureDirection:"up",
// 纹理流动方向，取值：left,right,up,down,
textureSpeed:10,
// 流动纹理速度,取值范围：1-10
textureRotation:0,
// 纹理旋转角度，取值范围：0-360
allowPick:!0,animations:[],customerMessage:{},wallText:void 0,wallTextFontSize:20,wallTextFontColor:"red",wallTextFontWeight:"normal",wallTextFontStyle:"normal",wallTextFontFamily:"Microsoft YaHei",closedWall:!1});function setDefaultStyleConfig(e){e.point&&Object.assign(X.point,e.point),e.line&&Object.assign(X.line,e.line),e.polygon&&Object.assign(X.polygon,e.polygon),e.wall&&Object.assign(X.wall,e.wall)}var K=function(e){function LineLayerImpl(e){var t;// 这个属性用于用户判断是什么线
return _classCallCheck(this,LineLayerImpl),(t=_callSuper(this,LineLayerImpl,[e])).uuid=getUID$1(),t.style=null,t.type="lineLayer",t}return _inherits(LineLayerImpl,e),_createClass(LineLayerImpl,[{key:"initStyle",value:function initStyle(){
// displayMode这个属性暂时从options.style对象上引用，
var e,t,i,r,n,o,s,l,h,u=null;return this.style?u=this.style:this.options.style&&(u=this.options.style),this._options.outlineStyle?(e=u.hasOwnProperty("lineDrawType")?u.lineDrawType:X.line.lineDrawType,{strokeWidth:u.hasOwnProperty("strokeWidth")?u.strokeWidth:X.polygon.strokeWidth,strokeColor:u.hasOwnProperty("strokeColor")?u.strokeColor:X.polygon.strokeColor,strokeOpacity:u.hasOwnProperty("strokeOpacity")?u.strokeOpacity:X.polygon.strokeOpacity,strokeDashArray:u.hasOwnProperty("strokeDashArray")?clone$1(u.strokeDashArray):clone$1(X.polygon.strokeDashArray),allowPick:u.hasOwnProperty("allowPick")?u.allowPick:X.polygon.allowPick,displayMode:u.hasOwnProperty("displayMode")?u.displayMode:X.polygon.displayMode,strokeVisible:u.hasOwnProperty("strokeVisible")?u.strokeVisible:X.polygon.strokeVisible,animations:defined(null===(t=u)||void 0===t?void 0:t.animations)?null===(i=u)||void 0===i?void 0:i.animations.slice():X.polygon.animations.slice(),customerMessage:defined(null===(r=u)||void 0===r?void 0:r.customerMessage)?null===(n=u)||void 0===n?void 0:n.customerMessage:clone$1(X.polygon.customerMessage),lineDrawType:e}):(e=u.hasOwnProperty("lineDrawType")?u.lineDrawType:X.line.lineDrawType,{lineWidth:u.hasOwnProperty("lineWidth")?u.lineWidth:X.line.lineWidth,lineColor:u.hasOwnProperty("lineColor")?u.lineColor:X.line.lineColor,lineOpacity:u.hasOwnProperty("lineOpacity")?u.lineOpacity:X.line.lineOpacity,dashArray:u.hasOwnProperty("dashArray")?clone$1(u.dashArray):clone$1(X.line.dashArray),allowPick:u.hasOwnProperty("allowPick")?u.allowPick:X.line.allowPick,displayMode:u.hasOwnProperty("displayMode")?u.displayMode:X.line.displayMode,lineVisible:u.hasOwnProperty("lineVisible")?u.lineVisible:X.line.lineVisible,animations:defined(null===(o=u)||void 0===o?void 0:o.animations)?null===(s=u)||void 0===s?void 0:s.animations.slice():X.line.animations.slice(),customerMessage:defined(null===(l=u)||void 0===l?void 0:l.customerMessage)?null===(h=u)||void 0===h?void 0:h.customerMessage:clone$1(X.polygon.customerMessage),lineDrawType:e})}
/**
       * 更新数据
       *
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
       * @param {Object}    map        minemap的实例化地图对象
       */},{key:"setData",value:function setData(e,t,i){var r;
/**
         * 数据量不够则返回
         */
if(_superPropGet(LineLayerImpl,"setData",this,3)([e,t,i]),e&&null!=e&&null!==(r=e.cartographic)&&void 0!==r&&r.length&&!(e.cartographic.length<2)){this.style=this.initStyle(),
// 需要将this.options.style替换成this.style
this.options.style=this.style;var n=lineString(e.cartographic,this.options);// 这里克隆为了查询，获取properties的属性
if(this.layer){
// 这里是source更新，但是layer获取source进行更新
var o=t.getLayer(this.layer.id).source;
// 组成对应的更新数据结构
t.getSource(o).setData(n)}else{var s;t.addSource("lineSource"+this.uuid,{type:"geojson",data:n,minzoom:1,maxzoom:23}),defined(this.style.lineVisible)&&(s=this.style.lineVisible?"visible":"none"),defined(this.style.strokeVisible)&&(s=this.style.strokeVisible?"visible":"none"),
// 这里还有一种方式就是在geojso的properties加属性，在开始添加图层，因为这里是new的实例化
// layer做成表达式，现在这个基类需要考虑跟更新实现结合：涉及到更新和增删
// 这里需要加判断classificationType类型
this.layer={id:"lineLayer"+this.uuid,type:"line",
//图层类型为"line"
source:"lineSource"+this.uuid,layout:{"line-join":"round","line-cap":"round",visibility:s},paint:{"line-width":this.style.hasOwnProperty("lineWidth")?this.style.lineWidth:this.style.strokeWidth,"line-color":this.style.hasOwnProperty("lineColor")?this.style.lineColor:this.style.strokeColor,"line-opacity":this.style.hasOwnProperty("lineOpacity")?this.style.lineOpacity:this.style.strokeOpacity},minzoom:1,maxzoom:23};var l=this.style.hasOwnProperty("dashArray")?this.style.dashArray:this.style.strokeDashArray;l&&(this.layer.paint["line-dasharray"]=l),"project_to_ground"===this.style.displayMode?this.layer.classificationType=minemap.ClassificationType.ALL:"surface"===this.style.displayMode?this.layer.classificationType=minemap.ClassificationType.FORCE_VECTOR_OVER_MODEL:"altitude"===this.style.displayMode&&(this.layer.classificationType=minemap.ClassificationType.NONE)}}}},{key:"render",value:function render(e){_superPropGet(LineLayerImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.layer&&!e.getLayer(this.layer.id)&&e.addLayer(this.layer)}
// 销毁
},{key:"destroy",value:function destroy(e){var t,i,r,n=null===(t=this.layer)||void 0===t?void 0:t.source;null!==(i=this.layer)&&void 0!==i&&i.id&&e.getLayer(null===(r=this.layer)||void 0===r?void 0:r.id)&&e.removeLayer(this.layer.id),n&&e.getSource(n)&&e.removeSource(n),this.uuid=null,this.style=null,this.type=null,_superPropGet(LineLayerImpl,"destroy",this,3)([])}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){this.style[i]=e[i];
// 判断图层的layout和paint，调用对应接口，这里需要注意stroke问题，为了当前的逻辑，图层更新，如果后期优化数据更新的话，这个接口需要处理
var r;"lineWidth"!==i&&"strokeWidth"!==i||(r="line-width"),"lineColor"!==i&&"strokeColor"!==i||(r="line-color"),"lineOpacity"!==i&&"strokeOpacity"!==i||(r="line-opacity"),"dashArray"!==i&&"strokeDashArray"!==i||(r="line-dasharray"),["lineWidth","strokeWidth","lineColor","strokeColor","lineOpacity","strokeOpacity","dashArray","strokeDashArray"].indexOf(i)>-1&&r&&t._map.setPaintProperty(this.layer.id,r,e[i]);var n;if("lineVisible"===i||"strokeVisible"===i)n=e[i]?"visible":"none",["lineVisible","strokeVisible"].indexOf(i)>-1&&t._map.setLayoutProperty(this.layer.id,"visibility",n);if("displayMode"===i){
// 保留layer对应的设置，移除layer。重新设置layer对象，重新添加
var o=shallowCopy(this.layer);
// 重新将style的演示赋值到layer上,因为修改样色，layer上的属性值没变，只是通过引擎渲染改变
o.paint={"line-color":this.style.hasOwnProperty("lineColor")?this.style.lineColor:this.style.strokeColor,"line-opacity":this.style.hasOwnProperty("lineOpacity")?this.style.lineOpacity:this.style.strokeOpacity,"line-width":this.style.hasOwnProperty("lineWidth")?this.style.lineWidth:this.style.strokeWidth};var s=this.style.hasOwnProperty("dashArray")?this.style.dashArray:this.style.strokeDashArray;s&&(o.paint["line-dasharray"]=s);var l=this.style.lineVisible?this.style.lineVisible:this.style.strokeVisible;o.layout={visibility:l?"visible":"none","line-join":"round","line-cap":"round"},t._map.removeLayer(this.layer.id),this.layer=null,
//根据不同的类型，设置对应layer的classificationType
"project_to_ground"===e[i]?o.classificationType=minemap.ClassificationType.ALL:"surface"===e[i]?o.classificationType=minemap.ClassificationType.FORCE_VECTOR_OVER_MODEL:"altitude"===e[i]&&(o.classificationType=minemap.ClassificationType.NONE),this.layer=o,
// 渲染
t._featureRenderer.render()}}}}])}(C);K.features=new Set,K.features.add(M.LINELAYER);var Q="drawing",Z="selecting",J="before-create",ee="created",te="idle",ie=function(e){function MarkerImpl(e){var t;return _classCallCheck(this,MarkerImpl),(t=_callSuper(this,MarkerImpl,[e])).style=null,t._editor=null,t.type="marker",t}
/**
     * 更新数据
     *
     * @param {{cartographic: Array<Vector3>, cartesian: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
     * @param {Object}     map    minemap的实例化对象
     * @param {Object}     editor    插件实例化对外暴露的类
     */return _inherits(MarkerImpl,e),_createClass(MarkerImpl,[{key:"setData",value:function setData(e,t,i){if(
// 需要注意这个高度问题，最开始默认是0，点击获取高度，但是数据导入的时候，数据从style来，所以需要从style读取，所以需要判断
_superPropGet(MarkerImpl,"setData",this,3)([e,t,i]),this.marker)
// 需要将样式赋值给marker的properties
this.marker.setLngLat([e.cartographic[0][0],e.cartographic[0][1]]),defined(e.cartographic[0][2])&&("project_to_ground"===this.style.displayMode?this.marker.setAltitude(e.cartographic[0][2]):this.marker.setAltitude(e.cartographic[0][2]+this.style.altitude));else{this._editor=i;var r,n=this.initStyle(),o=document.createElement("div");// 这里需要考虑dom元素的zInde，因为可能会在用户的dom元素上
if(o.id="marker"+getUID$1(),o.style.zIndex=10,n.text&&!defined(n.originalHeight)){
// 在想一个问题，这个多添加的dom要不要？
var s=document.createElement("div");s.innerText=n.text,s.style["font-family"]=n.fontFamily,s.style["font-style"]=n.fontStyle,s.style.fontSize=n.fontSize+"px",s.style.color=n.color,s.style["font-weight"]=n.fontWeight,s.style.opacity=n.opacity,s.style["pointer-events"]="none";var l=this._calculatTextWidthAndHeight(n.text,n),h=l.height,u=l.width;n.pointVisible?s.style.display="block":s.style.display="none",o.appendChild(s),defined(n.markerOffset[0])&&n.markerOffset[1]?r=new minemap.Marker(o,{offset:[n.markerOffset[0],n.markerOffset[1]]}).setLngLat([e.cartographic[0][0],e.cartographic[0][1]]):(r=new minemap.Marker(o,{offset:[-u/2,-h]}).setLngLat([e.cartographic[0][0],e.cartographic[0][1]]),n.markerOffset=[-u/2,-h]);var p={text:n.text,fontFamily:n.fontFamily,fontStyle:n.fontStyle,fontSize:n.fontSize,color:n.color,fontWeight:n.fontWeight,markerOffset:n.markerOffset,altitude:n.altitude,rotation:n.rotation,allowPick:n.allowPick,animations:n.animations,opacity:n.opacity,customerMessage:n.customerMessage,pointDrawType:n.pointDrawType,pointVisible:n.pointVisible,displayMode:n.displayMode};this.style=p,r.properties=this.options,r.setDraggable(!1),//此方法可以设置marker的拖拽属性，true为可以拖拽，false为不可以拖拽
r.setRotation(n.rotation),e.cartographic[0][2]&&("project_to_ground"===this.style.displayMode?r.setAltitude(e.cartographic[0][2]):r.setAltitude(e.cartographic[0][2]+this.style.altitude)),this.marker=r}else{var c=document.createElement("div");
// 解决导入导出
n.originalWidth?c.style.width=n.originalWidth*n.scale[0]+"px":(n.originalWidth=n.width,c.style.width=n.width*n.scale[0]+"px"),n.originalHeight?c.style.height=n.originalHeight*n.scale[1]+"px":(n.originalHeight=n.height,c.style.height=n.height*n.scale[1]+"px"),c.style.background="url("+n.pointUrl+")  no-repeat center",// 这里是png的图片
c.style["background-size"]="cover",c.style["pointer-events"]="none",// 如果不加这个无法触发点击事件
c.style.opacity=n.opacity,n.pointVisible?c.style.display="block":c.style.display="none",o.appendChild(c),defined(n.markerOffset[0])&&defined(n.markerOffset[1])?r=new minemap.Marker(o,{offset:[n.markerOffset[0],n.markerOffset[1]]}).setLngLat([e.cartographic[0][0],e.cartographic[0][1]]):(r=new minemap.Marker(o,{offset:[-n.width/2,-n.height]}).setLngLat([e.cartographic[0][0],e.cartographic[0][1]]),n.markerOffset=[-n.width/2,-n.height]);var d={width:n.width,height:n.height,pointUrl:n.pointUrl,markerOffset:n.markerOffset,altitude:n.altitude,rotation:n.rotation,scale:n.scale,allowPick:n.allowPick,animations:n.animations,opacity:n.opacity,customerMessage:n.customerMessage,originalHeight:n.originalHeight,originalWidth:n.originalWidth,pointDrawType:n.pointDrawType,pointVisible:n.pointVisible,displayMode:n.displayMode};this.style=d,r.properties=this.options,r.setDraggable(!1),//此方法可以设置marker的拖拽属性，true为可以拖拽，false为不可以拖拽
r.setRotation(n.rotation),e.cartographic[0][2]&&("project_to_ground"===this.style.displayMode?r.setAltitude(e.cartographic[0][2]):r.setAltitude(e.cartographic[0][2]+this.style.altitude)),this.marker=r}}}},{key:"initStyle",value:function initStyle(){var e,t,i,r,n,o,s,l,h,u,p,c,d,y,f,m,g,v,P,_,w,T,k,M,O,S=null;this.style?S=this.style:this.options.style&&(S=this.options.style);var I=S.hasOwnProperty("pointDrawType")?S.pointDrawType:X.point.pointDrawType,C=S.hasOwnProperty("pointUrl")?null===(e=S)||void 0===e?void 0:e.pointUrl:X.point.pointUrl,A=S.hasOwnProperty("width")?null===(t=S)||void 0===t?void 0:t.width:X.point.width,D=S.hasOwnProperty("height")?null===(i=S)||void 0===i?void 0:i.height:X.point.height,x=S.hasOwnProperty("pointVisible")?null===(r=S)||void 0===r?void 0:r.pointVisible:X.point.pointVisible,L=S.hasOwnProperty("altitude")?null===(n=S)||void 0===n?void 0:n.altitude:X.point.altitude,E=S.hasOwnProperty("markerOffset")?clone$1(null===(o=S)||void 0===o?void 0:o.markerOffset):clone$1(X.point.markerOffset),R=S.hasOwnProperty("text")?null===(s=S)||void 0===s?void 0:s.text:X.point.text,B=S.hasOwnProperty("color")?null===(l=S)||void 0===l?void 0:l.color:X.point.color,V=S.hasOwnProperty("opacity")?null===(h=S)||void 0===h?void 0:h.opacity:X.point.opacity,H=S.hasOwnProperty("fontSize")?null===(u=S)||void 0===u?void 0:u.fontSize:X.point.fontSize,N=S.hasOwnProperty("fontWeight")?null===(p=S)||void 0===p?void 0:p.fontWeight:X.point.fontWeight,U=S.hasOwnProperty("fontStyle")?null===(c=S)||void 0===c?void 0:c.fontStyle:X.point.fontStyle,G=S.hasOwnProperty("fontFamily")?null===(d=S)||void 0===d?void 0:d.fontFamily:X.point.fontFamily,W=S.hasOwnProperty("allowPick")?null===(y=S)||void 0===y?void 0:y.allowPick:X.point.allowPick,j=S.hasOwnProperty("rotation")?null===(f=S)||void 0===f?void 0:f.rotation:X.point.rotation,$=S.hasOwnProperty("scale")?null===(m=S)||void 0===m?void 0:m.scale.slice():X.point.scale.slice(),z=S.hasOwnProperty("displayMode")?null===(g=S)||void 0===g?void 0:g.displayMode:X.point.displayMode,q=null!==(v=S)&&void 0!==v&&v.animations?null===(P=S)||void 0===P?void 0:P.animations.slice():X.point.animations.slice(),Y=null!==(_=S)&&void 0!==_&&_.customerMessage?clone$1(null===(w=S)||void 0===w?void 0:w.customerMessage):clone$1(X.point.customerMessage),K=null!==(T=S)&&void 0!==T&&T.originalHeight?null===(k=S)||void 0===k?void 0:k.originalHeight:X.point.originalHeight;return{
// 多余的参数将接口拆分成对应图片和文字属性，测试先这样写
pointUrl:C,width:A,height:D,pointVisible:x,altitude:L,markerOffset:E,text:R,color:B,opacity:V,fontSize:H,fontWeight:N,fontFamily:G,allowPick:W,rotation:j,animations:q,customerMessage:Y,originalWidth:null!==(M=S)&&void 0!==M&&M.originalWidth?null===(O=S)||void 0===O?void 0:O.originalWidth:X.point.originalWidth,originalHeight:K,fontStyle:U,pointDrawType:I,displayMode:z,scale:$}}
/**
       * 计算文字的宽度和高度
       *
       * @param {string}     text    文本
       * @param {Object}     style    文本样式
       * @return {object}    文本的宽高
       */},{key:"_calculatTextWidthAndHeight",value:function _calculatTextWidthAndHeight(e,t){var i,r,n=document.createElement("canvas");if(e.indexOf("\n")>0){for(var o=[],s=e.split("\n"),l=0;l<s.length;l++){var h=n.getContext("2d");h.font="".concat(t.fontWeight," ").concat(t.fontSize,"px ").concat(t.fontFamily);var u=h.measureText(s[l]);o.push(u.width)}r=Math.max.apply(null,o),i=t.fontSize*s.length}else{var p=n.getContext("2d");p.font="".concat(t.fontWeight," ").concat(t.fontSize,"px ").concat(t.fontFamily);var c=p.measureText(e);r=c.width,
// height = styleObj.fontSize; // 暂时的文字高度是文字大小
i=c.actualBoundingBoxAscent+c.actualBoundingBoxDescent}return{width:r,height:i}}},{key:"render",value:function render(e){_superPropGet(MarkerImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){var t=this;this.marker&&!document.getElementById(this.marker.id)&&(this.marker.addTo(e),this.marker._element.onclick=function(e){if(!t._editor._featureEditor.isEditing()){var i=t.identificationCode,r=t._editor.history.dataStore.getFeatureInstancesById(i.id);r.minemapInstance.style.allowPick?(t._editor.selectedFeature=r,e.stopPropagation(),//阻止事件的向上传播,这样就不会触发map的点击事件
t._editor._featureEditor.changeMode({type:i.type,subType:i.subType,code:i.code,status:Z,id:i.id}),t._editor.fire(c.SELECTED,{feature:t._editor.selectedFeature})):t._editor.fire(c.UNSELECTED,{feature:t._editor.selectedFeature})}})}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       */},{key:"updateStyle",value:function updateStyle(e){var t=Object.keys(e)[0];if(this.style.hasOwnProperty(t)&&this.style[t]!==e[t])if(this.style[t]=e[t],"displayMode"===t){var i=this.getData();i.cartographic[0][2]&&("project_to_ground"===this.style.displayMode?this.marker.setAltitude(i.cartographic[0][2]):this.marker.setAltitude(i.cartographic[0][2]+this.style.altitude));
// 设置控制点高度变化
}else if("rotation"===t)this.marker.setRotation(e[t]);else if("width"===t||"height"===t||"fontSize"===t)this.marker._element.firstChild.style[t]=e[t]+"px",this.style.scale[0]=this.style.width/this.style.originalWidth,this.style.scale[1]=this.style.height/this.style.originalHeight;else if("markerOffset"===t)
// 同时考虑宽高加像素px
this.marker.setOffset(e[t]);else if("scale"===t)
// 原始宽高 * scale
this.style.width=this.style.originalWidth*e[t][0],this.style.height=this.style.originalHeight*e[t][1],this.marker._element.firstChild.style.width=this.style.width+"px",this.marker._element.firstChild.style.height=this.style.height+"px";else if("text"===t){this.marker._element.firstChild.innerText=e[t];
// 重新计算offset
var r=this._calculatTextWidthAndHeight(e[t],this.style),n=r.height,o=r.width;
// 这里需要考虑，如果用户设置了偏移，这个偏移应该按照用户的offset计算？这个值是不是需要改变
this.marker.setOffset([-o/2,-n/2])}else if("opacity"===t||"color"===t||"fontFamily"===t||"fontStyle"===t||"fontWeight"===t)this.marker._element.firstChild.style[t]=e[t];else if("pointUrl"===t)this.marker._element.firstChild.style.background="url("+this.style.pointUrl+")  no-repeat center",// 这里是png的图片;
this.marker._element.firstChild.style.backgroundSize="cover";else if("pointVisible"===t)this.marker._element.firstChild.style.display=e[t]?"block":"none";else if("altitude"===t){var s=this.getData();s.cartographic[0][2]&&("project_to_ground"===this.style.displayMode?this.marker.setAltitude(s.cartographic[0][2]):this.marker.setAltitude(s.cartographic[0][2]+this.style.altitude))}}
// 销毁
},{key:"destroy",value:function destroy(){this.marker&&this.marker.remove(),this.style=null,this.type=null,_superPropGet(MarkerImpl,"destroy",this,3)([])}}])}(C);ie.features=new Set,ie.features.add(M.MARKER);var re=function(e){function SymbolLayerImpl(e){var t;return _classCallCheck(this,SymbolLayerImpl),(t=_callSuper(this,SymbolLayerImpl,[e])).uuid=getUID$1(),t.style=null,t.type="symbolLayer",t}
// 初始化标号样式
return _inherits(SymbolLayerImpl,e),_createClass(SymbolLayerImpl,[{key:"initStyle",value:function initStyle(){
//TODO 这里暂时只是添加部分属性，如果后期需要symbol的所有layout和paint属性，那就添加
var e=null;this.style?e=this.style:this.options.style&&(e=this.options.style);var t=e.hasOwnProperty("pointDrawType")?e.pointDrawType:X.point.pointDrawType,i=e.hasOwnProperty("text")?e.text:X.point.text,r=e.hasOwnProperty("anchor")?e.anchor:X.point.anchor,n=e.hasOwnProperty("opacity")?e.opacity:X.point.opacity,o=e.hasOwnProperty("color")?e.color:X.point.color,s=e.hasOwnProperty("textJustify")?e.textJustify:X.point.textJustify,l=e.hasOwnProperty("fontFamily")?e.fontFamily:X.point.fontFamily,h=e.hasOwnProperty("fontSize")?e.fontSize:X.point.fontSize,u=e.hasOwnProperty("pointVisible")?e.pointVisible:X.point.pointVisible,p=e.hasOwnProperty("allowPick")?e.allowPick:X.point.allowPick,c=e.hasOwnProperty("animations")?e.animations.slice():X.point.animations.slice(),d=e.hasOwnProperty("customerMessage")?clone$1(e.customerMessage):clone$1(X.line.customerMessage),y=e.hasOwnProperty("textMaxWidth")?e.textMaxWidth:X.point.textMaxWidth;
// 判断标号样式优先级最高,这些属性可以扩展
return defined(this._options.symbolStyle)&&(defined(this._options.symbolStyle.text)&&(i=this._options.symbolStyle.text),defined(this._options.symbolStyle.textJustify)&&(s=this._options.symbolStyle.textJustify),defined(this._options.symbolStyle.anchor)&&(r=this._options.symbolStyle.anchor)),{text:i,anchor:r,opacity:n,color:o,textJustify:s,fontFamily:l,fontSize:h,pointVisible:u,allowPick:p,textMaxWidth:y,pointDrawType:t,animations:c,customerMessage:d}}
/**
       * 更新数据
       *
       * @param {{cartographic: Array<Vector3>, cartesian: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
       * @param {Object}    map        minemap的实例化地图对象
       */},{key:"setData",value:function setData(e,t,i){var r;
// 对symbol进行换行处理text-max-width换行不准确
if(_superPropGet(SymbolLayerImpl,"setData",this,3)([e,t,i]),this.style=this.initStyle(),null!==(r=this._options.symbolStyle)&&void 0!==r&&r.textMaxWidth&&defined(this.style.text)){for(var n=document.createElement("canvas").getContext("2d"),o=0,s="",l=t.getZoom(),h=0;h<this.style.text.length;h++){n.font="".concat(this.style.fontSize,"px ").concat(this.style.fontFamily);var u=n.measureText(this.style.text[h]).width;(o+=u)>this._options.symbolStyle.textMaxWidth&&(s+=h+",",o=u)}this.options._wrap=s.substring(0,s.length-1),
//删除
delete this._options.symbolStyle.textMaxWidth,this.style._drawZoom=l}
// 平移会更新控制点，引线文本会生成cartographic
var p=point([e.cartographic[0][0],e.cartographic[0][1]],this.options);// 这里克隆为了查询，获取properties的属性
if(this.layer){
// 这里是source更新，但是layer获取source进行更新
var c=t.getLayer(this.layer.id).source;
// 组成对应的更新数据结构
t.getSource(c).setData(p),delete this.options._wrap}else{t.addSource("pointSource"+this.uuid,{type:"geojson",data:p,minzoom:1,maxzoom:23});var d=this.style.pointVisible?"visible":"none";this.layer={id:"symbolLayer"+this.uuid,type:"symbol",
//图层类型为"line"
source:"pointSource"+this.uuid,layout:{"text-field":this.style.text,"text-size":this.style.fontSize,"text-anchor":this.style.anchor,visibility:d,
// 这些参数也可以写成参数
"text-pitch-alignment":"map","text-rotation-alignment":"map"},paint:{
// "icon-color": "#ff0000",
"text-color":this.style.color,"text-opacity":this.style.opacity},minzoom:1,maxzoom:23},defined(this.style.textJustify)&&(this.layer.layout["text-justify"]=this.style.textJustify)}}},{key:"render",value:function render(e){_superPropGet(SymbolLayerImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.layer&&!e.getLayer(this.layer.id)&&e.addLayer(this.layer)}
// 销毁
},{key:"destroy",value:function destroy(e){var t,i=null===(t=this.layer)||void 0===t?void 0:t.source;e.getLayer(this.layer.id)&&e.removeLayer(this.layer.id),e.getSource(i)&&e.removeSource(i),this.uuid=null,this.style=null,this.type=null,_superPropGet(SymbolLayerImpl,"destroy",this,3)([])}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){if(this.style[i]=e[i],"fontSize"===i){
// 需要重新计算zoom和换行问题
var r=t._map.getZoom();this.style._drawZoom=r;
// const data = this.getData();
// 这里特殊不能用本身的setData方法是因为：矩形的宽度为了代码整洁性，没保存，所以文字切分出问题了
var n=t._history.dataStore.getFeatureInstancesById(this.identificationCode.id),o=n.getData();n.setData(o,t._map),t._map.setLayoutProperty(this.layer.id,"text-size",e[i])}"color"===i&&t._map.setPaintProperty(this.layer.id,"text-color",e[i]),"opacity"===i&&t._map.setPaintProperty(this.layer.id,"text-opacity",e[i]),"fontFamily"===i&&t._map.setLayoutProperty(this.layer.id,"text-font",e[i]),"text"===i&&t._map.setLayoutProperty(this.layer.id,"text-field",e[i]),"pointVisible"===i&&t._map.setLayoutProperty(this.layer.id,"visibility",e[i]?"visible":"none")}}}])}(C);re.features=new Set,re.features.add(M.SYMBOL);var ne=function(e){function CircleLayerImpl(e){return _classCallCheck(this,CircleLayerImpl),_callSuper(this,CircleLayerImpl,[e])}return _inherits(CircleLayerImpl,e),_createClass(CircleLayerImpl,[{key:"initStyle",value:function initStyle(){
// const color = this.style?.color
//   ? this.style?.color
//   : DEFAULT_STYLE.point.color;
// const opacity = this.style?.opacity
//   ? this.style?.opacity
//   : DEFAULT_STYLE.point.opacity;
// const radius = this.style?.radius
//   ? this.style?.radius
//   : DEFAULT_STYLE.point.radius;
}}])}(C);ne.features=new Set,ne.features.add(M.DOUBLE_SIDED),ne.features.add(M.DEPTH_TEST),ne.features.add(M.PIXEL_UNIT);
/**
   *
   * billboard类
   * @property   {minemap.Map}      map     minemap的实例化对象
   * @property   {editor}           editor  最外层的编辑对象
   * @property   {history}          history  操作历史存储对象
   */
var oe=function(e){function BillboardImpl(e){var t;return _classCallCheck(this,BillboardImpl),(t=_callSuper(this,BillboardImpl,[e])).style=null,t.type="billboard",t}
/**
     * 更新数据和样式
     *
     * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
     * @param {minemap.Map}     map    minemap的地图实例化对象
     * @param {editor}          editor    最外层的编辑对象
     */return _inherits(BillboardImpl,e),_createClass(BillboardImpl,[{key:"setData",value:function setData(e,t,i){var r,n=this;if(_superPropGet(BillboardImpl,"setData",this,3)([e,t,i]),this.style=this.initStyle(),this.primitive)r="project_to_ground"===this.style.displayMode?[e.cartographic[0][0],e.cartographic[0][1],e.cartographic[0][2]]:[e.cartographic[0][0],e.cartographic[0][1],e.cartographic[0][2]+this.style.altitude],this.primitive._material.position=r;else if(this.style.originalHeight&&this.style.originalWidth||(this.style.originalHeight=this.style.height,this.style.originalWidth=this.style.width),this.style.width=this.style.originalWidth*this.style.scale[0],this.style.height=this.style.originalHeight*this.style.scale[1],this.style.pointUrl)loadImage(this.style.pointUrl).then((function(i){var r=clone$1(n.initStyle());r.image=i;var o,s=createBillboardTextureByAttribute(r);o="project_to_ground"===n.style.displayMode?[e.cartographic[0][0],e.cartographic[0][1],e.cartographic[0][2]]:[e.cartographic[0][0],e.cartographic[0][1],e.cartographic[0][2]+n.style.altitude];var l=new minemap.BillboardMaterial({position:o,pixelResolution:[s.width,s.height],image:s.canvas,depthTest:n.style.pointDepthTest,center:new minemap.Math.Vector2(0,-.5)});defined(n.style.pointDepthTest)&&(l.pickColorDepthTest=n.style.pointDepthTest),n.primitive=new minemap.Primitive({geometry:new minemap.Geometries.BillboardGeometry({}),material:l,properties:n.options,allowPick:!0,show:n.style.pointVisible,classificationType:minemap.ClassificationType.IGNORECLASSIFICATION}),n.render(t)}));else{
// 这里考虑没有图片路径的情况，是否需要
var o=createBillboardTextureByAttribute(clone$1(this.initStyle())),s=new minemap.BillboardMaterial({position:[e.cartographic[0][0],e.cartographic[0][1],e.cartographic[0][2]],pixelResolution:[o.width,o.height],image:o.canvas,depthTest:this.style.pointDepthTest,center:new minemap.Math.Vector2(0,-.5)});defined(this.style.pointDepthTest)&&(s.pickColorDepthTest=this.style.pointDepthTest),this.primitive=new minemap.Primitive({geometry:new minemap.Geometries.BillboardGeometry({}),material:s,properties:this.options,allowPick:!0,show:this.style.pointVisible,classificationType:minemap.ClassificationType.IGNORECLASSIFICATION})}}
/**
       * 初始化标号样式
       *
       */},{key:"initStyle",value:function initStyle(){var e,t,i,r,n,o,s,l,h,u=null;this.style?u=this.style:this.options.style&&(u=this.options.style);var p=u.hasOwnProperty("pointDrawType")?u.pointDrawType:X.point.pointDrawType,c=u.hasOwnProperty("pointUrl")?u.pointUrl:X.point.pointUrl,d=u.hasOwnProperty("text")?u.text:X.point.text,y=u.hasOwnProperty("color")?u.color:X.point.color,f=u.hasOwnProperty("fontSize")?u.fontSize:X.point.fontSize,m=u.hasOwnProperty("fontWeight")?u.fontWeight:X.point.fontWeight,g=u.hasOwnProperty("fontStyle")?u.fontStyle:X.point.fontStyle,v=u.hasOwnProperty("fontFamily")?u.fontFamily:X.point.fontFamily,P=u.hasOwnProperty("backgroundColor")?u.backgroundColor:X.point.backgroundColor,_=u.hasOwnProperty("backgroundOpacity")?u.backgroundOpacity:X.point.backgroundOpacity,w=u.hasOwnProperty("width")?u.width:X.point.width,T=u.hasOwnProperty("height")?u.height:X.point.height,k=u.hasOwnProperty("textStrokeWidth")?u.textStrokeWidth:X.point.textStrokeWidth,M=u.hasOwnProperty("textStrokeColor")?u.textStrokeColor:X.point.textStrokeColor,O=u.hasOwnProperty("anchor")?u.anchor:X.point.anchor,S=u.hasOwnProperty("allowPick")?u.allowPick:X.point.allowPick,I=u.hasOwnProperty("pointVisible")?u.pointVisible:X.point.pointVisible,C=u.hasOwnProperty("displayMode")?u.displayMode:X.point.displayMode,A=u.hasOwnProperty("altitude")?u.altitude:X.point.altitude,D=u.hasOwnProperty("opacity")?u.opacity:X.point.opacity,x=u.hasOwnProperty("pointDepthTest")?u.pointDepthTest:X.point.pointDepthTest;return{fontSize:f,fontFamily:v,fontWeight:m,backgroundColor:P,backgroundOpacity:_,color:y,textStrokeColor:M,imgOpacity:1,width:w,height:T,textStrokeWidth:k,text:d,anchor:O,allowPick:S,pointUrl:c,pointVisible:I,customerMessage:null!==(e=u)&&void 0!==e&&e.customerMessage?clone$1(null===(t=u)||void 0===t?void 0:t.customerMessage):clone$1(X.point.customerMessage),fontStyle:g,pointDrawType:p,displayMode:C,altitude:A,opacity:D,pointDepthTest:x,animations:null!==(i=u)&&void 0!==i&&i.animations?null===(r=u)||void 0===r?void 0:r.animations.slice():X.point.animations.slice(),originalHeight:null!==(n=u)&&void 0!==n&&n.originalHeight?null===(o=u)||void 0===o?void 0:o.originalHeight:X.point.originalHeight,originalWidth:null!==(s=u)&&void 0!==s&&s.originalWidth?null===(l=u)||void 0===l?void 0:l.originalWidth:X.point.originalWidth,scale:u.hasOwnProperty("scale")?null===(h=u)||void 0===h?void 0:h.scale.slice():X.point.scale.slice()}}
/**
       * 渲染到地图上
       * @param {minemap.Map}     map    minemap的地图实例化对象
       */},{key:"render",value:function render(e){_superPropGet(BillboardImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}
/**
       * 添加到地图上
       * @param {minemap.Map}     map    minemap的地图实例化对象
       */},{key:"addTo",value:function addTo(e){this.primitive&&!e.getPrimitiveById(this.primitive.id)&&e.addPrimitive(this.primitive)}
/**
       * 更新样式
       *
       * @param {style}  style    样式对象
       */},{key:"updateStyle",value:function updateStyle(e){var t=this,i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){
// 赋值样式，根据样式生成对应的问题，进行纹理更新，实现billboard的纹理变化
if(this.style[i]=e[i],"scale"===i?(this.style.width=this.style.originalWidth*this.style[i][0],this.style.height=this.style.originalHeight*this.style[i][1]):"width"===i?this.style.scale[0]=this.style[i]/this.style.originalWidth:"height"===i&&(this.style.scale[1]=this.style[i]/this.style.originalHeight),this.style.pointUrl)loadImage(this.style.pointUrl).then((function(e){var i=t.style;
// 考虑scale和宽高问题
i.image=e;var r=createBillboardTextureByAttribute(i);t.primitive._material.pixelResolution=[r.width,r.height],t.primitive._material.image=r.canvas}));else{var r=createBillboardTextureByAttribute(this.style);this.primitive._material.pixelResolution=[r.width,r.height],this.primitive._material.image=r.canvas}if("pointVisible"===i&&(this.primitive.show=e[i]),"opacity"===i)this.primitive._material.opacity=e[i];else if("displayMode"===i){var n=this.getData();this.setData(n)}else if("pointDepthTest"===i)this.primitive._material.depthTest=e[i],defined(e[i])&&(this.primitive._material.pickColorDepthTest=e[i]);else if("altitude"===i){var o,s=this.getData();o="project_to_ground"===this.style.displayMode?[s.cartographic[0][0],s.cartographic[0][1],s.cartographic[0][2]]:[s.cartographic[0][0],s.cartographic[0][1],s.cartographic[0][2]+this.style.altitude],this.primitive._material.position=o}}}
/**
       * 销毁billboard
       * @param {minemap.Map}     map    minemap的地图实例化对象
       */},{key:"destroy",value:function destroy(e){this.primitive&&e.getPrimitiveById(this.primitive.id)&&e.removePrimitiveById(this.primitive.id),this.style=null,this.type=null,_superPropGet(BillboardImpl,"destroy",this,3)([])}}])}(C);oe.features=new Set,oe.features.add(M.BILLBOARD);var ae=function(e){function GltfImpl(e){var t;return _classCallCheck(this,GltfImpl),(t=_callSuper(this,GltfImpl,[e])).uuid=getUID$1(),t.style=null,t.type="gltf",t}
/**
     * 更新数据
     *
     * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
     */return _inherits(GltfImpl,e),_createClass(GltfImpl,[{key:"setData",value:function setData(e,t,i){if(_superPropGet(GltfImpl,"setData",this,3)([e,t,i]),this.style=this.initStyle(),this.sceneComponent){var r=minemap.Transforms.cartographicToFixedFrame(new minemap.Math.Vector3(e.controlPoints[0][0],e.controlPoints[0][1],e.controlPoints[0][2])),n=new minemap.Math.Matrix4;// 平移矩阵
n[12]=this.style.gltfTranslation[0],n[13]=this.style.gltfTranslation[1],"project_to_ground"===this.style.displayMode?n[14]=0:n[14]=this.style.gltfTranslation[2];
// 这里先进行YZ翻转，只有这样引擎的路径动画的方向才是正确的，所以有了旋转90，-90,0
var o=new minemap.Math.Matrix4;// 旋转矩阵
o.rotateX(90*Math.PI/180),o.rotateY(-90*Math.PI/180),o.rotateZ(0*Math.PI/180);
// 这个是旋转，X、Y、Z轴
var s=new minemap.Math.Matrix4;// 旋转矩阵
s.rotateX(this.style.gltfRotation[0]*Math.PI/180),s.rotateY(this.style.gltfRotation[1]*Math.PI/180),s.rotateZ(this.style.gltfRotation[2]*Math.PI/180);var l=new minemap.Math.Matrix4;// 缩放矩阵
l.scale([this.style.gltfScale[0],this.style.gltfScale[1],this.style.gltfScale[2]]),r.multiplyRight(n).multiplyRight(o).multiplyRight(s).multiplyRight(l),this.sceneComponent.properties=this.options,this.sceneComponent.setMatrix(r),this.sceneComponent.updateMatrixWorld(!0)}else{var h=minemap.Transforms.cartographicToFixedFrame(new minemap.Math.Vector3(e.controlPoints[0][0],e.controlPoints[0][1],e.controlPoints[0][2])),u=new minemap.Math.Matrix4;// 平移矩阵
u[12]=this.style.gltfTranslation[0],u[13]=this.style.gltfTranslation[1],"project_to_ground"===this.style.displayMode?u[14]=0:u[14]=this.style.gltfTranslation[2];
// 这里先进行YZ翻转，只有这样引擎的路径动画的方向才是正确的，所以有了旋转90，-90,0
var p=new minemap.Math.Matrix4;// 旋转矩阵
p.rotateX(90*Math.PI/180),p.rotateY(-90*Math.PI/180),p.rotateZ(0*Math.PI/180);var c=new minemap.Math.Matrix4;// 旋转矩阵
c.rotateX(this.style.gltfRotation[0]*Math.PI/180),c.rotateY(this.style.gltfRotation[1]*Math.PI/180),c.rotateZ(this.style.gltfRotation[2]*Math.PI/180);var d=new minemap.Math.Matrix4;// 缩放矩阵
d.scale([this.style.gltfScale[0],this.style.gltfScale[1],this.style.gltfScale[2]]),h.multiplyRight(u).multiplyRight(p).multiplyRight(c).multiplyRight(d),this.sceneComponent=t.addSceneComponent({id:this.uuid+"gltf",type:"3d-model",data:this.style.data,
// 要加载的gltf格式数据
modelFolder:this.style.modelFolder,
// 该数据引用图片等资源的文件夹路径
matrix:h,
// 锚点（模型局部坐标原点）的经纬度位置
properties:this.options,visibility:this.style.pointVisible?"visible":"none",classificationType:minemap.ClassificationType.IGNORECLASSIFICATION,allowPick:this.style.allowPick,lightingModel:this.style.lightingModel,backCulling:this.style.backCulling,loaded:function loaded(){
// 模型加载完成的回调函数
}})}}
// 初始化样式
},{key:"initStyle",value:function initStyle(){var e,t,i,r,n,o,s,l,h=null;this.style?h=this.style:this.options.style&&(h=this.options.style);var u=h.hasOwnProperty("pointDrawType")?h.pointDrawType:X.point.pointDrawType,p=h.hasOwnProperty("data")?h.data:X.point.data,c=h.hasOwnProperty("modelFolder")?h.modelFolder:X.point.modelFolder,d=h.hasOwnProperty("gltfTranslation")?h.gltfTranslation.slice():X.point.gltfTranslation.slice(),y=h.hasOwnProperty("gltfRotation")?h.gltfRotation.slice():X.point.gltfRotation.slice(),f=h.hasOwnProperty("gltfScale")?h.gltfScale.slice():X.point.gltfScale.slice(),m=h.hasOwnProperty("allowPick")?h.allowPick:X.point.allowPick,g=h.hasOwnProperty("pointVisible")?null===(e=h)||void 0===e?void 0:e.pointVisible:X.point.pointVisible,v=h.hasOwnProperty("displayMode")?null===(t=h)||void 0===t?void 0:t.displayMode:X.point.displayMode;return{data:p,modelFolder:c,gltfTranslation:d,gltfRotation:y,gltfScale:f,allowPick:m,pointVisible:g,animations:null!==(i=h)&&void 0!==i&&i.animations?null===(r=h)||void 0===r?void 0:r.animations.slice():X.point.animations.slice(),customerMessage:null!==(n=h)&&void 0!==n&&n.customerMessage?clone$1(null===(o=h)||void 0===o?void 0:o.customerMessage):clone$1(X.point.customerMessage),pointDrawType:u,displayMode:v,backCulling:h.hasOwnProperty("backCulling")?null===(s=h)||void 0===s?void 0:s.backCulling:X.point.backCulling,lightingModel:h.hasOwnProperty("lightingModel")?null===(l=h)||void 0===l?void 0:l.lightingModel:X.point.lightingModel}}},{key:"render",value:function render(e){_superPropGet(GltfImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.sceneComponent&&!e.getSceneComponent(this.sceneComponent.id)&&e.addSceneComponent(this.sceneComponent)}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){
// 赋值样式，根据样式生成对应的问题，进行纹理更新，实现billboard的纹理变化
if(this.style[i]=e[i],"data"===i||"modelFolder"===i){
// 删除sceneComponent
t._map.removeSceneComponent(this.sceneComponent.id),this.sceneComponent=null;var r=this.getData();this.setData(r,t._map,t)}if("gltfTranslation"===i||"displayMode"===i||"gltfRotation"===i||"gltfScale"===i){var n=this.getData();this.setData(n,t._map,t)}"pointVisible"===i&&(this.sceneComponent.visibility=e[i]?"visible":"none")}}
// 销毁
},{key:"destroy",value:function destroy(e){this.sceneComponent&&e.getSceneComponent(this.sceneComponent.id)&&e.removeSceneComponent(this.sceneComponent.id),this.uuid=null,this.style=null,this.type=null,_superPropGet(GltfImpl,"destroy",this,3)([])}}])}(C);
/*
   * @Author: lsw
   * @Date: 2023-09-26 10:21:16
   * @LastEditTime: 2023-11-07 10:46:26
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\data\minemap-object-impl\propsToMineMapFeatures.js
   */
/**
   * 将样式参数转换成对应的地图图层特性
   * @param {any}   options.depthTest     深度测试
   * @param {any}   options.doubleSided   深度测试
   * @param {any}   options.displayMode   深度测试
   * @return {Array<string>}
   */
function propsToMineMapFeatures(e){var t,i,r,n,o=[];
// 这里需要将配置样式考虑下，如果在配置样式中设置全局对应属性，当然option的优先级高于配置样式
//深度测试
// if (options.depthTest) {
//   features.push(MINEMAP_IMPL_FEATURES.DEPTH_TEST);
// }
// //贴地
//   if (
//     options.displayMode &&
//     options.displayMode == FEATURE_DISPLAY_MODE.ADAPT_TO_TERRAIN
//   ) {
//     features.push(MINEMAP_IMPL_FEATURES.ADAPT_TO_TERRAIN);
//   }
// //带纹理
// if (
//   options.style &&
//   (options.style.textureUrl ||
//     options.style.fillTexture ||
//     options.style.texture)
// ) {
//   features.push(MINEMAP_IMPL_FEATURES.WITH_TEXTURE);
// }
// //带立体侧面，我暂时理解成primitive
// if (
//   options.style &&
//   defined(options.style.extrudedHeight) &&
//   options.style.extrudedHeight > 0
// ) {
//   features.push(MINEMAP_IMPL_FEATURES.VOLUME_SHOW);
// }
return null!=e&&null!==(t=e.style)&&void 0!==t&&t.pointDrawType?("marker"===e.style.pointDrawType&&o.push(M.MARKER),"point"===e.style.pointDrawType&&o.push(M.POINT),"cilcle"===e.style.pointDrawType&&o.push(M.CIRCLE),"billboard"===e.style.pointDrawType&&o.push(M.BILLBOARD),"symbol"===e.style.pointDrawType&&o.push(M.SYMBOL),"gltf"===e.style.pointDrawType&&o.push(M.GLTF)):("marker"===X.point.pointDrawType&&o.push(M.MARKER),"point"===X.point.pointDrawType&&o.push(M.POINT),"cilcle"===X.point.pointDrawType&&o.push(M.CIRCLE),"billboard"===X.point.pointDrawType&&o.push(M.BILLBOARD),"symbol"===X.point.pointDrawType&&o.push(M.SYMBOL),"gltf"===X.point.pointDrawType&&o.push(M.GLTF)),null!=e&&null!==(i=e.style)&&void 0!==i&&i.lineDrawType?("lineLayer"===e.style.lineDrawType&&o.push(M.LINELAYER),"linePrimitive"===e.style.lineDrawType&&o.push(M.LINEPRIMITIVE),"spriteLayer"===e.style.lineDrawType&&o.push(M.SPRITELAYER)):("lineLayer"===X.line.lineDrawType&&o.push(M.LINELAYER),"linePrimitive"===X.line.lineDrawType&&o.push(M.LINEPRIMITIVE),"spriteLayer"===X.line.lineDrawType&&o.push(M.SPRITELAYER)),null!=e&&null!==(r=e.style)&&void 0!==r&&r.fillDrawType?("fillLayer"===e.style.fillDrawType&&o.push(M.FILLLAYER),"extrusionLayer"===e.style.fillDrawType&&o.push(M.EXTRUSIONLAYER),"polygonPrimitive"===e.style.fillDrawType&&o.push(M.POLYGONPRIMITIVE)):("fillLayer"===X.polygon.fillDrawType&&o.push(M.FILLLAYER),"extrusionLayer"===X.polygon.fillDrawType&&o.push(M.EXTRUSIONLAYER),"polygonPrimitive"===X.polygon.fillDrawType&&o.push(M.POLYGONPRIMITIVE)),null!=e&&null!==(n=e.style)&&void 0!==n&&n.wallDrawType?"wall"===e.style.wallDrawType&&o.push(M.WALL):"wall"===X.wall.wllDrawType&&o.push(M.WALL),o}
/**
   * 判断当前的impl对象是否有对应的feature，如果有，会继续采用，如果没有将会采用新的feature，触发条件，有一个不符合将会决定为不符合
   * @param {Array<string>}   features    minemap impl的特性功能，如贴地，带高度，带深度测试等
   * @param {MineMapObjectImpl}  CLASS    minemap impl的构造函数名，非实例！
   */
// export function hasSpecialFeature(features, CLASS) {
//   for (let i = 0; i < features.length; i++) {
//     if (!CLASS.features.has(features[i])) {
//       return false;
//     }
//   }
//   return true;
// }
function hasSpecialFeature(e,t){for(var i=0;i<e.length;i++)if(t.features.has(e[i]))return!0;return!1}ae.features=new Set,ae.features.add(M.GLTF);var se=function(e){function PointPrimitiveImpl(e,t){var i;return _classCallCheck(this,PointPrimitiveImpl),(i=_callSuper(this,PointPrimitiveImpl,[e]))._editor=t,i.style=null,i.type="pointPrimitive",i}
/**
     * 初始化样式
     *
     */return _inherits(PointPrimitiveImpl,e),_createClass(PointPrimitiveImpl,[{key:"initStyle",value:function initStyle(){var e,t,i,r,n=null;this.style?n=this.style:this.options.style&&(n=this.options.style);var o=n.hasOwnProperty("pointDrawType")?n.pointDrawType:X.point.pointDrawType;return{pixelSize:n.hasOwnProperty("pixelSize")?n.pixelSize:X.point.pixelSize,color:n.hasOwnProperty("color")?n.color:X.point.color,outlineColor:n.hasOwnProperty("outlineColor")?n.outlineColor:X.point.outlineColor,outlineWidth:n.hasOwnProperty("outlineWidth")?n.outlineWidth:X.point.outlineWidth,translucencyByDistance:n.hasOwnProperty("translucencyByDistance")?n.translucencyByDistance:X.point.translucencyByDistance,scaleByDistance:n.hasOwnProperty("scaleByDistance")?n.scaleByDistance:X.point.scaleByDistance,pointVisible:n.hasOwnProperty("pointVisible")?n.pointVisible:X.point.pointVisible,allowPick:n.hasOwnProperty("allowPick")?n.allowPick:X.point.allowPick,displayMode:n.hasOwnProperty("displayMode")?n.displayMode:X.point.displayMode,animations:null!==(e=n)&&void 0!==e&&e.animations?null===(t=n)||void 0===t?void 0:t.animations.slice():X.point.animations.slice(),customerMessage:null!==(i=n)&&void 0!==i&&i.customerMessage?clone$1(null===(r=n)||void 0===r?void 0:r.customerMessage):clone$1(X.point.customerMessage),pointDrawType:o}}
/**
       * 更新数据
       *
       * @param {{cartographic: Array<Vector3>, cartesian: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
       * @param {Object}    map        minemap的实例化地图对象
       */},{key:"setData",value:function setData(e,t,i){_superPropGet(PointPrimitiveImpl,"setData",this,3)([e,t,i]),this.editor=i,this.style=this.initStyle(),this.primitive?this.primitive.position=minemap.Math.Vector3.fromDegrees(e.cartographic[0][0],e.cartographic[0][1],e.cartographic[0][2]):this.primitive=new minemap.PointPrimitive({show:this.style.pointVisible,position:minemap.Math.Vector3.fromDegrees(e.cartographic[0][0],e.cartographic[0][1],e.cartographic[0][2]),pixelSize:this.style.pixelSize,color:this.style.color,outlineColor:this.style.outlineColor,outlineWidth:this.style.outlineWidth,properties:this.options})}},{key:"render",value:function render(e){_superPropGet(PointPrimitiveImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(){this.primitive&&this.editor.pointPrimitiveCollection.add(this.primitive)}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       */},{key:"updateStyle",value:function updateStyle(e){var t=Object.keys(e)[0];this.style.hasOwnProperty(t)&&this.style[t]!==e[t]&&(this.style[t]=e[t],"pointVisible"===t&&(this.primitive.show=e[t]))}
// 销毁
},{key:"destroy",value:function destroy(){this.primitive&&this.editor.pointPrimitiveCollection.remove(this.primitive,!0),this.style=null,this.type=null,_superPropGet(PointPrimitiveImpl,"destroy",this,3)([])}}])}(C);se.features=new Set,se.features.add(M.POINT);
/**
   * @class
   *
   * 如果point feature有变，那么将会更新当前的minemapInstance
   */
var le=function(e){function PointFeature(e,t){var i;return _classCallCheck(this,PointFeature),(i=_callSuper(this,PointFeature,[e,t]))._editor=t,i.init(e,t),i}return _inherits(PointFeature,e),_createClass(PointFeature,[{key:"init",value:function init(e,t){this.minemapImplClasses=[ie,re,ne,oe,se,ae],this.minemapInstance=this.getPreferredMineMapImpl(e,t)}},{key:"addTo",value:function addTo(e){this.added||(this.minemapInstance.addTo(e),this.added=!0)}},{key:"displayMode",get:function get(){return this._options.displayMode}
/**
       * 获取最佳的minemap图层对象选取
       *
       * @param options
       * @return {MarkerImpl|MineMapObjectImpl}
       */,set:function set(e){e!==w.ADAPT_TO_TERRAIN?(this._options.displayMode=e,this.minemapInstance=this.getPreferredMineMapImpl(this._options)):console.error("点不具有贴地的能力")}},{key:"getPreferredMineMapImpl",value:function getPreferredMineMapImpl(e,t){for(var i=propsToMineMapFeatures(e),r=0;r<this.minemapImplClasses.length;r++){if(hasSpecialFeature(i,this.minemapImplClasses[r]))return this.minemapInstance&&this.minemapInstance.constructor===this.minemapImplClasses[r]?this.minemapInstance:(this.minemapInstance.destroy(t._map),new this.minemapImplClasses[r](e))}return null}},{key:"setData",value:function setData(e,t,i){"simple"===this._options.subType&&(
// 兼容数据格式，单独绘制和组合绘制问题
e.cartographic=e.controlPoints),_superPropGet(PointFeature,"setData",this,3)([e,t,i])}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){_superPropGet(PointFeature,"updateStyle",this,3)([e,t])}
/**
       * 删除事件
       *
       * @param state
       */},{key:"onTrash",value:function onTrash(){this.destroy(this._editor._map)}
/**
       * 销毁feature
       */},{key:"destroy",value:function destroy(e){_superPropGet(PointFeature,"destroy",this,3)([e]),this.minemapInstance=null,this.minemapImplClasses=null}}])}(D),he={TWO_PI:2*Math.PI,HALF_PI:Math.PI/2,FITTING_COUNT:100,ZERO_TOLERANCE:1e-9};
/*
   * @Author: lsw
   * @Date: 2023-05-18 10:25:59
   * @LastEditTime: 2024-02-05 11:28:10
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\util\PlotUtil.js
   */
function distance(e,t){return Math.sqrt(Math.pow(e[0]-t[0],2)+Math.pow(e[1]-t[1],2))}
/**
   * @description: 两个数字是否相等的极限
   * @param {*} t 数字
   * @param {*} e 数字
   * @param {*} i 极限值
   * @return {*} 是否相等
   */
/**
   * @description: 经纬度转墨卡托
   * @param {*} point 经纬度坐标数组
   * @return {*}
   */
function wgsToMercator(e){var t=e[0],i=e[1],r=20037508.34*t/180,n=Math.log(Math.tan((90+i)*Math.PI/360))/(Math.PI/180);return[r,n=20037508.34*n/180]}
/**
   * @description: 墨卡托转经纬度
   * @param {*} point 墨卡托坐标数组
   * @return {*}
   */function mercatorToWGS(e){var t=e[0],i=e[1]/20037508.34*180;return[t/20037508.34*180,i=180/Math.PI*(2*Math.atan(Math.exp(i*Math.PI/180))-Math.PI/2)]}
/**
   * @description: 计算两点(不带高度)的墨卡托距离
   * @param {*} point1 第一个点
   * @param {*} point2 第二个点
   * @return {*} 返回
   */function mercatorDistance(e,t){return Math.sqrt(Math.pow(e[0]-t[0],2)+Math.pow(e[1]-t[1],2))}
// 根据3个点计算圆的中心点
function getCircleCenterOfThreePoints(e,t,i){var r=[(e[0]+t[0])/2,(e[1]+t[1])/2],n=[r[0]-e[1]+t[1],r[1]+e[0]-t[0]],o=[(e[0]+i[0])/2,(e[1]+i[1])/2];
// 计算交点
return function getIntersectPoint(e,t,i,r){var n,o,s,l;if(e[1]==t[1])return[o=(n=(r[0]-i[0])/(r[1]-i[1]))*(e[1]-i[1])+i[0],s=e[1]];if(i[1]==r[1])return[o=(l=(t[0]-e[0])/(t[1]-e[1]))*(i[1]-e[1])+e[0],s=i[1]];return l=(t[0]-e[0])/(t[1]-e[1]),n=(r[0]-i[0])/(r[1]-i[1]),s=(l*e[1]-e[0]-n*i[1]+i[0])/(l-n),o=l*s-l*e[1]+e[0],[o,s]}
// 计算方向
(r,n,o,[o[0]-e[1]+i[1],o[1]+e[0]-i[0]])}function getAzimuth(e,t){var i;if(t[1]==e[1]&&t[0]==e[0])return 0;var r=Math.asin(Math.abs(t[1]-e[1])/mercatorDistance(e,t));return t[1]>=e[1]&&t[0]>=e[0]?i=r+Math.PI:t[1]>=e[1]&&t[0]<e[0]?i=he.TWO_PI-r:t[1]<e[1]&&t[0]<e[0]?i=r:t[1]<e[1]&&t[0]>=e[0]&&(i=Math.PI-r),i}
// 根据3个点计算角度
function getAngleOfThreePoints(e,t,i){var r=getAzimuth(t,e)-getAzimuth(t,i);return r<0?r+he.TWO_PI:r}
// 是否是顺时针方向
function isClockWise(e,t,i){return(i[1]-e[1])*(t[0]-e[0])>(t[1]-e[1])*(i[0]-e[0])}
// 根据中心点、半径、起始角度、终点角度计算弧线
function getArcPoints(e,t,i,r){var n,o,s=[],l=r-i;l=l<0?l+he.TWO_PI:l;for(var h=0;h<=he.FITTING_COUNT;h++){var u=i+l*h/he.FITTING_COUNT;n=e[0]+t*Math.cos(u),o=e[1]+t*Math.sin(u),s.push([mercatorToWGS([n,o])[0],mercatorToWGS([n,o])[1]])}return s}
/**
   * 计算点到射线的最短距离。
   * @private
   * @param   {Array<number>} point - 位置点
   * @param   {Array<number>} linePoints - 射线的两点
   * @returns {number} 返回点到射线的最短距离
   */
// 获取曲线点
function getCurvePoints(e,t){for(var i,r,n=
// 获取最左边的控制点
function getLeftMostControlPoint(e,t){var i,r,n=t[0],o=t[1],s=t[2],l=getBisectorNormals(0,n,o,s),h=l[0],u=getNormal(n,o,s);if(Math.sqrt(u[0]*u[0]+u[1]*u[1])>he.ZERO_TOLERANCE){var p=middlePoint(n,o),c=n[0]-p[0],d=n[1]-p[1],y=2/mercatorDistance(n,o),f=-y*d,m=y*c,g=f*f-m*m,v=2*f*m,P=m*m-f*f,_=h[0]-p[0],w=h[1]-p[1];
// coordinates of reflected vector
i=p[0]+g*_+v*w,r=p[1]+v*_+P*w}else i=n[0]+e*(o[0]-n[0]),r=n[1]+e*(o[1]-n[1]);return[i,r]}
// 获取最右边的控制点
(e,t),o=[n],s=0;s<t.length-2;s++){var l=getBisectorNormals(e,i=t[s],r=t[s+1],t[s+2]);o=o.concat(l)}var h=function getRightMostControlPoint(e,t){var i,r,n=t.length,o=t[n-3],s=t[n-2],l=t[n-1],h=getBisectorNormals(0,o,s,l),u=h[1],p=getNormal(o,s,l);if(Math.sqrt(p[0]*p[0]+p[1]*p[1])>he.ZERO_TOLERANCE){var c=middlePoint(s,l),d=l[0]-c[0],y=l[1]-c[1],f=2/mercatorDistance(s,l),m=-f*y,g=f*d,v=m*m-g*g,P=2*m*g,_=g*g-m*m,w=u[0]-c[0],T=u[1]-c[1];
// coordinates of reflected vector
i=c[0]+v*w+P*T,r=c[1]+P*w+_*T}else i=l[0]+e*(s[0]-l[0]),r=l[1]+e*(s[1]-l[1]);return[i,r]}
// 平分法线
(e,t);o.push(h);for(var u=[],p=0;p<t.length-1;p++){i=t[p],r=t[p+1];for(var c=0;c<he.FITTING_COUNT;c++){var d=getCubicValue(c/he.FITTING_COUNT,i,o[2*p],o[2*p+1],r);
// 在这里计算
u.push(d)}u.push(r)}return u}function getBisectorNormals(e,t,i,r){var n,o,s,l=getNormal(t,i,r),h=Math.sqrt(l[0]*l[0]+l[1]*l[1]),u=l[0]/h,p=l[1]/h,c=mercatorDistance(t,i),d=mercatorDistance(i,r);return h>he.ZERO_TOLERANCE?isClockWise(t,i,r)?(s=e*c,n=[i[0]-s*p,i[1]+s*u],s=e*d,o=[i[0]+s*p,i[1]-s*u]):(s=e*c,n=[i[0]+s*p,i[1]-s*u],s=e*d,o=[i[0]-s*p,i[1]+s*u]):(n=[i[0]+e*(t[0]-i[0]),i[1]+e*(t[1]-i[1])],o=[i[0]+e*(r[0]-i[0]),i[1]+e*(r[1]-i[1])]),[n,o]}
// 获取法线
function getNormal(e,t,i){var r=e[0]-t[0],n=e[1]-t[1],o=Math.sqrt(r*r+n*n);r/=o,n/=o;var s=i[0]-t[0],l=i[1]-t[1],h=Math.sqrt(s*s+l*l);return[r+(s/=h),n+(l/=h)]}
// 计算立方值
function getCubicValue(e,t,i,r,n){var o=n[2]-t[2],s=1-(e=Math.max(Math.min(e,1),0)),l=e*e,h=l*e,u=s*s,p=u*s;return[p*t[0]+3*u*e*i[0]+3*s*l*r[0]+h*n[0],p*t[1]+3*u*e*i[1]+3*s*l*r[1]+h*n[1],e*o+t[2]]}
// 计算中间点
function middlePoint(e,t){return[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2]}
// 计算整条线的距离
function wholeDistance(e){for(var t=0,i=0;i<e.length-1;i++)t+=distance(e[i],e[i+1]);return t}function getBaseLength(e){return Math.pow(wholeDistance(e),.99)}
// 根据起点、终点、角度、距离、顺时针方向计算第三点
function getThirdPoint(e,t,i,r,n){var o=getAzimuth(e,t),s=n?o+i:o-i,l=r*Math.cos(s),h=r*Math.sin(s);return[t[0]+l,t[1]+h]}
// 获取QB样条曲线点
function getQBSplinePoints(e){if(e.length<=2)return e;var t=[],i=e.length-2-1;t.push(e[0]);for(var r=0;r<=i;r++)for(var n=0;n<=1;n+=.05){for(var o=0,s=0,l=0,h=0;h<=2;h++){var u=getQuadricBSplineFactor(h,n);if(o+=u*e[r+h][0],s+=u*e[r+h][1],e[r+h+1])l=(e[r+h+1][2]-e[r+h][2])*n+e[r+h][2];else l=e[r+h][2]}t.push([o,s,l])}return t.push(e[e.length-1]),t}
// 获取四边形样条因子
function getQuadricBSplineFactor(e,t){return 0==e?Math.pow(t-1,2)/2:1==e?(-2*Math.pow(t,2)+2*t+1)/2:2==e?Math.pow(t,2)/2:0}
// 获取贝塞尔曲线点
function getBezierPoints(e){if(e.length<=2)return e;for(var t=[],i=e.length-1,r=0;r<=1;r+=.01){for(var n=0,o=0,s=0;s<=i;s++){var l=getBinomialFactor(i,s),h=Math.pow(r,s),u=Math.pow(1-r,i-s);n+=l*h*u*e[s][0],o+=l*h*u*e[s][1]}t.push([n,o])}t.push(e[i]);
// 根据计算的贝塞尔曲线，和传入点的比对，找出对应的索引，按照长度和比例进行插值
// 看下数据，发现有两个点和其他点的高度差距有点大，所以不均匀切分，所以重新计算
for(var p=0;p<=e.length-1;p++){var c=Math.floor(100/(e.length-1)),d=100%(e.length-1);if(p<e.length-2)for(var y=e[p+1][2]-e[p][2],f=c*p;f<c*(p+1);f++){var m=y/c*(f-c*p)+e[p][2];t[f][2]=m}else if(p===e.length-2)for(var g=e[p+1][2]-e[p][2],v=c*p;v<c*(p+1)+d;v++){var P=g/(c+d)*(v-c*p)+e[p][2];t[v][2]=P}}return t}
// 获取二元加速因子
function getBinomialFactor(e,t){return getFactorial(e)/(getFactorial(t)*getFactorial(e-t))}
// 获取因子
function getFactorial(e){if(e<=1)return 1;if(2==e)return 2;if(3==e)return 6;if(4==e)return 24;if(5==e)return 120;for(var t=1,i=1;i<=e;i++)t*=i;return t}
// 根据经纬度球中心点和最高高程
function getControlPointsCenter(e){for(var t=e.length,i=0,r=0,n=[],o=0;o<t;o++)i+=e[o][0],r+=e[o][1],n.push(e[o][2]);return[i/t,r/t,Math.max.apply(Math,n)]}
// 根据两点距离求值,重点说下最后一个boolean参数，默认是按照正常属性的话，不需要传入
function getHeightByGetThirdPoint(e,t,i,r){
// if (!boolean) {
//   const dis = distance(pnt1, pnt2);
//   const dis1 = distance(pnt2, headLeft);
//   const projectDistance = dis1 * Math.cos(angle);
//   const height = ((pnt1[2] - pnt2[2]) * projectDistance) / dis + pnt2[2];
//   return height;
// } else {
//   const dis = distance(pnt1, pnt2);
//   const dis1 = distance(pnt1, headLeft);
//   const projectDistance = dis1 * Math.cos(angle);
//   const height = ((pnt2[2] - pnt1[2]) * projectDistance) / dis + pnt1[2];
//   return height;
// }
var n,o=distance(e,t),s=distance(i,t)*Math.cos(r)/o;return function equalFuzzy(e,t,i){return i||(i=1e-18),Math.abs(e-t)<=i}(s,0,1e-15)?t[2]:(n=s*(e[2]-t[2]),t[2]+n)}
// 按照比例返回线段上的位置点
function getScalePointByLines(e,t){if(t>=1)return e;for(var i=0,r=[0],n=0;n<e.length-1;n++){var o=[new minemap.Math.Vector3(e[n][0],e[n][1],e[n][2]),new minemap.Math.Vector3(e[n+1][0],e[n+1][1],e[n+1][2])],s=minemap.Measurement3D.distance(o);i+=parseFloat(s),r.push(i)}var l=i*t,h=r.indexOf(l);
//根据大于和小于的关系，确认百分比点的前一个控制点
if(h>-1)return e.slice(0,h);
// 下面是计算点在哪两个点之间
for(var u=0,p=0;p<r.length-1;p++)r[p]<l&&l<r[p+1]&&(
// 这里需要判断刚好在控制点
u=p);
// 根据location可以获取当前占比所在控制点区间是controlPoints[location]和controlPoints[location+1]之间
// location前面的点组成的组成的长度
for(var c=l-r[u],d=[new minemap.Math.Vector3(e[u][0],e[u][1],e[u][2]),new minemap.Math.Vector3(e[u+1][0],e[u+1][1],e[u+1][2])],y=minemap.Measurement3D.distance(d),f=c/parseFloat(y),m=new minemap.Math.Vector3(e[u][0],e[u][1],e[u][2]),g=minemap.Transforms.cartographicToCartesian3(m),v=new minemap.Math.Vector3(e[u+1][0],e[u+1][1],e[u+1][2]),P=minemap.Transforms.cartographicToCartesian3(v),_=[P[0]-g[0],P[1]-g[1],P[2]-g[2]],w=[_[0]*f+g[0],_[1]*f+g[1],_[2]*f+g[2]],T=minemap.Transforms.cartesian3ToCartographic(new minemap.Math.Vector3(w[0],w[1],w[2])),k=[],M=0;M<=u;M++)k.push(e[M]);return k.push(T),k}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-14 15:56:21
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\Circle.js
   */
// circle: 圆
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */
/*
   * @Author: lsw
   * @Date: 2023-09-26 10:21:16
   * @LastEditTime: 2023-11-15 15:04:25
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\Arc.js
   */
// arc: 弧线
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */
function getArcFitPoints(e){var t=[];if(e.length<=2)return t.push({type:"line",
// 返回类型
points:e}),t;if(3===e.length){for(var i=-1/0,r=0;r<e.length;r++)i<e[r][2]&&(i=e[r][2]);var n,o,s=wgsToMercator(e[0]),l=wgsToMercator(e[1]),h=wgsToMercator(e[2]),u=getCircleCenterOfThreePoints(s,l,h),p=mercatorDistance(s,u),c=getAzimuth(s,u),d=getAzimuth(l,u);isClockWise(s,l,h)?(n=d,o=c):(n=c,o=d);for(var y=getArcPoints(u,p,n,o),f=[],m=0;m<y.length;m++)f.push([y[m][0],y[m][1],i]);return t.push({type:"line",
// 返回类型
points:f}),t}}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-14 15:57:04
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\Rectangle.js
   */
// rectangle: 矩形
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */
/*
   * @Author: lsw
   * @Date: 2023-09-26 10:21:16
   * @LastEditTime: 2023-11-20 17:59:07
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\AttackDirection.js
   */
// AssaultDirection: 进攻方向
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */
function getAttackDirectionFitPoints(e){
// 计算箭尾
var t=[],i=e[0],r=e[1];if(2===e.length)return t.push({type:"line",
// 返回类型
points:e,
// 返回拟合点
outlineStyle:!0}),t;isClockWise(e[0],e[1],e[2])&&(i=e[1],r=e[0]);var n=[middlePoint(i,r)].concat(e.slice(2)),o=function getArrowHeadPoints$4(e,t,i,r,n,o,s,l){var h=getBaseLength(e),u=h*r,p=e[e.length-1];h=distance(p,e[e.length-2]);var c=distance(t,i);u>c*l&&(u=c*l);var d=u*n,y=u*s,f=(u=u>h?h:u)*o,m=getThirdPoint(e[e.length-2],p,0,u,!0);m.push(getHeightByGetThirdPoint(e[e.length-2],p,m,0));var g=getThirdPoint(e[e.length-2],p,0,f,!0);g.push(getHeightByGetThirdPoint(e[e.length-2],p,g,0));var v=getThirdPoint(p,m,he.HALF_PI,d,!1);v.push(getHeightByGetThirdPoint(p,m,v,he.HALF_PI));var P=getThirdPoint(p,m,he.HALF_PI,d,!0);P.push(getHeightByGetThirdPoint(p,m,P,he.HALF_PI));var _=getThirdPoint(p,g,he.HALF_PI,y,!1);_.push(getHeightByGetThirdPoint(p,g,_,he.HALF_PI));var w=getThirdPoint(p,g,he.HALF_PI,y,!0);return w.push(getHeightByGetThirdPoint(p,g,w,he.HALF_PI)),[_,v,p,P,w]}(n,i,r,.18,.3,.85,.15,.8),s=o[0],l=o[4],h=function getArrowBodyPoints$4(e,t,i,r){for(var n=wholeDistance(e),o=getBaseLength(e)*r,s=distance(t,i),l=(o-s)/2,h=0,u=[],p=[],c=1;c<e.length-1;c++){var d=getAngleOfThreePoints(e[c-1],e[c],e[c+1])/2,y=(o/2-(h+=distance(e[c-1],e[c]))/n*l)/Math.sin(d),f=getThirdPoint(e[c-1],e[c],Math.PI-d,y,!0);f.push(getHeightByGetThirdPoint(e[c-1],e[c],f,Math.PI-d));var m=getThirdPoint(e[c-1],e[c],d,y,!1);m.push(getHeightByGetThirdPoint(e[c-1],e[c],m,d)),u.push(f),p.push(m)}return u.concat(p)}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-15 15:49:07
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\Curve.js
   */
// curve: 曲线
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(n,s,l,distance(i,r)/getBaseLength(n)),u=h.length,p=[i].concat(h.slice(0,u/2));p.push(s);var c=[r].concat(h.slice(u/2,u));c.push(l),p=getQBSplinePoints(p),c=getQBSplinePoints(c);var d=p.concat(o,c.reverse());return d.push(d[0]),t.push({type:"polygon",
// 返回类型
points:d}),t.push({type:"line",
// 返回类型
points:d,
// 返回拟合点
outlineStyle:!0}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-15 17:49:27
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\Ellipse.js
   */
// ellipse: 椭圆
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */
function getEllipseFitPoints(e){var t=[];
// 参考https://blog.csdn.net/u014090257/article/details/89010589
if(2===e.length)return t.push({points:e,type:"line",outlineStyle:!0}),t;for(var i=-1/0,r=0;r<e.length;r++)i<e[r][2]&&(i=e[r][2]);for(var n,o,s,l,h=middlePoint(e[0],e[1]),u=distance(e[0],e[1])/2,p=function distanceOfPointAndLine(e,t){var i=e[0],r=e[1],n=t[0][0],o=t[0][1],s=t[1][0],l=t[1][1],h=Math.abs(Math.sqrt(Math.pow(i-n,2)+Math.pow(r-o,2))),u=Math.abs(Math.sqrt(Math.pow(i-s,2)+Math.pow(r-l,2))),p=Math.abs(Math.sqrt(Math.pow(n-s,2)+Math.pow(o-l,2))),c=(h+u+p)/2;return 2*Math.abs(Math.sqrt(c*(c-h)*(c-u)*(c-p)))/p}(e[2],[e[0],e[1]]),c=[],d=0;d<=he.FITTING_COUNT;d++)n=2*Math.PI*d/he.FITTING_COUNT,o=h[0]+u*Math.cos(n),s=h[1]+p*Math.sin(n),c.push([o,s]);
// 计算前两个点和椭圆轴线的夹角，交点是center点
var y={x1:c[0][0]-h[0],y1:c[0][1]-h[1]},f={x2:-1,y2:0},m=y.x1*f.x2+y.y1*f.y2,g=y.x1*f.y2-y.y1*f.x2;l=-Math.atan2(g,m);for(
// 拟合点全部以中心点旋转，（线和水平半轴的）弧度
// b.x = ( a.x - o.x)cos(angle) - (a.y - o.y)sin(angle) + o.x
// b.y = (a.x - o.x)sin(angle) + (a.y - o.y)cos(angle) + o.y
// 参考https://wenku.baidu.com/view/ac7c0846a01614791711cc7931b765ce05087ac7.html
var v=[],P=0;P<c.length;P++)o=(c[P][0]-h[0])*Math.cos(l)-(c[P][1]-h[1])*Math.sin(l)+h[0],s=(c[P][0]-h[0])*Math.sin(l)+(c[P][1]-h[1])*Math.cos(l)+h[1],v.push([o,s,i]);return t.push({points:v,type:"polygon"}),t.push({points:v,type:"line",outlineStyle:!0}),t.push({type:"point",points:[[h[0],h[1],i]]}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-20 10:20:17
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\FineArrow.js
   */
// fineArrow: 直箭头
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2024-02-21 10:22:26
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\PincerArrow.js
   */
// PincerArrow: 钳击箭头
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */
function getPincerArrowFitPoints(e){var t=[];if(e.length<=2)return t.push({type:"line",points:e,outlineStyle:!0}),t;var i,r,n=null,o=null,s=e[0],l=e[1],h=e[2],u=e.length;3==u?(o=
// 计算对称点
function getTempPoint4(e,t,i){var r,n,o,s,l=middlePoint(e,t),h=distance(l,i),u=getAngleOfThreePoints(e,l,i);u<he.HALF_PI?(n=h*Math.sin(u),o=h*Math.cos(u),s=getThirdPoint(e,l,he.HALF_PI,n,!1),r=getThirdPoint(l,s,he.HALF_PI,o,!0)):u>=he.HALF_PI&&u<Math.PI?(n=h*Math.sin(Math.PI-u),o=h*Math.cos(Math.PI-u),s=getThirdPoint(e,l,he.HALF_PI,n,!1),r=getThirdPoint(l,s,he.HALF_PI,o,!1)):u>=Math.PI&&u<1.5*Math.PI?(n=h*Math.sin(u-Math.PI),o=h*Math.cos(u-Math.PI),s=getThirdPoint(e,l,he.HALF_PI,n,!0),r=getThirdPoint(l,s,he.HALF_PI,o,!0)):(n=h*Math.sin(2*Math.PI-u),o=h*Math.cos(2*Math.PI-u),s=getThirdPoint(e,l,he.HALF_PI,n,!0),r=getThirdPoint(l,s,he.HALF_PI,o,!1));return r}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2024-02-19 17:44:20
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\Sector.js
   */
// sector: 扇形
/**
   * @description: 根据控制点，计算拟合点
   * @param {*} points 控制点
   */(s,l,h),o.push(h[2])):o=e[3],n=3==u||4==u?middlePoint(s,l):e[4],isClockWise(s,l,h)?(i=getArrowPoints(s,n,o,!1),r=getArrowPoints(n,l,h,!0)):(i=getArrowPoints(l,n,h,!1),r=getArrowPoints(n,s,o,!0));var p=i.length,c=(p-5)/2,d=i.slice(0,c),y=i.slice(c,c+5),f=i.slice(c+5,p),m=r.slice(0,c),g=r.slice(c,c+5),v=r.slice(c+5,p);m=getBezierPoints(m);
// 强制将中间点的高度变高
var P=getBezierPoints(v.concat(d.slice(1)));f=getBezierPoints(f);var _=m.concat(g,P,y,f);
// let resultPoints = leftArrowPnts.concat(rightArrowPnts);
return _.push(_[0]),t.push({type:"polygon",points:_}),t.push({type:"line",points:_,outlineStyle:!0}),t}function getArrowPoints(e,t,i,r){var n=middlePoint(e,t),o=distance(n,i),s=getThirdPoint(i,n,0,.3*o,!0);s.push(getHeightByGetThirdPoint(i,n,s,0));var l=getThirdPoint(i,n,0,.5*o,!0);l.push(getHeightByGetThirdPoint(i,n,l,0));var h=getThirdPoint(n,s,he.HALF_PI,o/5,r);h.push(getHeightByGetThirdPoint(n,s,h,he.HALF_PI));var u=getThirdPoint(n,l,he.HALF_PI,o/4,r);u.push(getHeightByGetThirdPoint(n,l,u,he.HALF_PI));var p=[n,h,u,i],c=
// 计算钳击箭头箭头位置的拟合点
function getArrowHeadPoints$3(e,t,i,r,n,o,s){var l=getBaseLength(e),h=l*r,u=e[e.length-1],p=h*n,c=h*s,d=h*o,y=getThirdPoint(e[e.length-2],u,0,h,!0);y.push(getHeightByGetThirdPoint(e[e.length-2],u,y,0));var f=getThirdPoint(e[e.length-2],u,0,d,!0);f.push(getHeightByGetThirdPoint(e[e.length-2],u,f,0));var m=getThirdPoint(u,y,he.HALF_PI,p,!1);m.push(getHeightByGetThirdPoint(u,y,m,he.HALF_PI));var g=getThirdPoint(u,y,he.HALF_PI,p,!0);g.push(getHeightByGetThirdPoint(u,y,g,he.HALF_PI));var v=getThirdPoint(u,f,he.HALF_PI,c,!1);v.push(getHeightByGetThirdPoint(u,f,v,he.HALF_PI));var P=getThirdPoint(u,f,he.HALF_PI,c,!0);return P.push(getHeightByGetThirdPoint(u,f,P,he.HALF_PI)),[v,m,u,g,P]}
// 计算钳击箭头箭身位置的拟合点
(p,0,0,.25,.3,.85,.15),d=c[0],y=c[4],f=function getArrowBodyPoints$3(e,t,i,r){for(var n=wholeDistance(e),o=getBaseLength(e)*r,s=distance(t,i),l=(o-s)/2,h=0,u=[],p=[],c=1;c<e.length-1;c++){var d=getAngleOfThreePoints(e[c-1],e[c],e[c+1])/2,y=(o/2-(h+=distance(e[c-1],e[c]))/n*l)/Math.sin(d),f=getThirdPoint(e[c-1],e[c],Math.PI-d,y,!0);f.push(getHeightByGetThirdPoint(e[c-1],e[c],f,Math.PI-d));var m=getThirdPoint(e[c-1],e[c],d,y,!1);m.push(getHeightByGetThirdPoint(e[c-1],e[c],m,d)),u.push(f),p.push(m)}return u.concat(p)}(p,d,y,distance(e,t)/getBaseLength(p)/2),m=f.length,g=f.slice(0,m/2),v=f.slice(m/2,m);
// 计算箭头部分
return g.push(d),v.push(y),(g=g.reverse()).push(t),(v=v.reverse()).push(e),g.reverse().concat(c,v)}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-20 17:49:07
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\SquadCombat.js
   */
// SquadCombat: 分队战斗行动
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */
function getSquadCombatFitPoints(e){var t=[],i=
// 返回尾部点
function getTailPoints$1(e){var t=getBaseLength(e),i=.1*t,r=getThirdPoint(e[1],e[0],he.HALF_PI,i,!1);
// const tailWidth = allLength * this.tailWidthFactor;
r.push(getHeightByGetThirdPoint(e[1],e[0],r,he.HALF_PI));var n=getThirdPoint(e[1],e[0],he.HALF_PI,i,!0);return n.push(getHeightByGetThirdPoint(e[1],e[0],n,he.HALF_PI)),[r,n]}
// 这里重写接口，是因为以前的接口的内部数据也继承了
(e),r=function getArrowHeadPoints$2(e,t,i,r,n,o,s,l){var h=getBaseLength(e),u=h*r,p=e[e.length-1];h=distance(p,e[e.length-2]);var c=distance(t,i);u>c*l&&(u=c*l);var d=u*n,y=u*s,f=(u=u>h?h:u)*o,m=getThirdPoint(e[e.length-2],p,0,u,!0);m.push(getHeightByGetThirdPoint(e[e.length-2],p,m,0));var g=getThirdPoint(e[e.length-2],p,0,f,!0);g.push(getHeightByGetThirdPoint(e[e.length-2],p,g,0));var v=getThirdPoint(p,m,he.HALF_PI,d,!1);v.push(getHeightByGetThirdPoint(p,m,v,he.HALF_PI));var P=getThirdPoint(p,m,he.HALF_PI,d,!0);P.push(getHeightByGetThirdPoint(p,m,P,he.HALF_PI));var _=getThirdPoint(p,g,he.HALF_PI,y,!1);_.push(getHeightByGetThirdPoint(p,g,_,he.HALF_PI));var w=getThirdPoint(p,g,he.HALF_PI,y,!0);return w.push(getHeightByGetThirdPoint(p,g,w,he.HALF_PI)),[_,v,p,P,w]}(e,i[0],i[1],.18,.3,.85,.15,.8),n=r[0],o=r[4],s=function getArrowBodyPoints$2(e,t,i,r){for(var n=wholeDistance(e),o=getBaseLength(e)*r,s=distance(t,i),l=(o-s)/2,h=0,u=[],p=[],c=1;c<e.length-1;c++){var d=getAngleOfThreePoints(e[c-1],e[c],e[c+1])/2,y=(o/2-(h+=distance(e[c-1],e[c]))/n*l)/Math.sin(d),f=getThirdPoint(e[c-1],e[c],Math.PI-d,y,!0);f.push(getHeightByGetThirdPoint(e[c-1],e[c],f,Math.PI-d));var m=getThirdPoint(e[c-1],e[c],d,y,!1);m.push(getHeightByGetThirdPoint(e[c-1],e[c],f,d)),u.push(f),p.push(m)}return u.concat(p)}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2024-01-23 18:11:13
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\SwallowTailAttackDirection.js
   */
// swallowTailAttackDirection: 燕尾进攻方向
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(e,n,o,.1),l=s.length,h=[i[0]].concat(s.slice(0,l/2));h.push(n);var u=[i[1]].concat(s.slice(l/2,l));u.push(o),h=getQBSplinePoints(h),u=getQBSplinePoints(u);var p=h.concat(r,u.reverse());return p.push(p[0]),t.push({type:"polygon",points:p}),t.push({type:"line",points:p,outlineStyle:!0}),t}function getSwallowTailAttackDirectionFitPoints(e){var t=[];if(e.length<=2)return t.push({type:"line",points:e,outlineStyle:!0}),t;var i=e[0],r=e[1];isClockWise(e[0],e[1],e[2])&&(i=e[1],r=e[0]);var n=middlePoint(i,r),o=[n].concat(e.slice(2)),s=
// 这里重写接口，是因为以前的接口的内部数据也继承了
function getArrowHeadPoints$1(e,t,i,r,n,o,s,l){var h=getBaseLength(e),u=h*r,p=e[e.length-1];h=distance(p,e[e.length-2]);var c=distance(t,i);u>c*l&&(u=c*l);var d=u*n,y=u*s;u=u>h?h:u;var f=u*o,m=getThirdPoint(e[e.length-2],p,0,u,!0);m.push(getHeightByGetThirdPoint(e[e.length-2],p,m,0));var g=getThirdPoint(e[e.length-2],p,0,f,!0);g.push(getHeightByGetThirdPoint(e[e.length-2],p,g,0));var v=getThirdPoint(p,m,he.HALF_PI,d,!1);v.push(getHeightByGetThirdPoint(p,m,v,he.HALF_PI));var P=getThirdPoint(p,m,he.HALF_PI,d,!0);P.push(getHeightByGetThirdPoint(p,m,P,he.HALF_PI));var _=getThirdPoint(p,g,he.HALF_PI,y,!1);_.push(getHeightByGetThirdPoint(p,g,_,he.HALF_PI));var w=getThirdPoint(p,g,he.HALF_PI,y,!0);return w.push(getHeightByGetThirdPoint(p,g,w,he.HALF_PI)),[_,v,p,P,w]}(o,i,r,.18,.3,.85,.15,.8),l=s[0],h=s[4],u=distance(i,r),p=getBaseLength(o),c=.3*getBaseLength([n,e[2]]),d=getThirdPoint(o[1],o[0],0,c,!0);d.push(getHeightByGetThirdPoint(o[1],o[0],d,0));var y=function getArrowBodyPoints$1(e,t,i,r){for(var n=wholeDistance(e),o=getBaseLength(e)*r,s=distance(t,i),l=(o-s)/2,h=0,u=[],p=[],c=1;c<e.length-1;c++){var d=getAngleOfThreePoints(e[c-1],e[c],e[c+1])/2,y=(o/2-(h+=distance(e[c-1],e[c]))/n*l)/Math.sin(d),f=getThirdPoint(e[c-1],e[c],Math.PI-d,y,!0);f.push(getHeightByGetThirdPoint(e[c-1],e[c],f,Math.PI-d));var m=getThirdPoint(e[c-1],e[c],d,y,!1);m.push(getHeightByGetThirdPoint(e[c-1],e[c],m,d)),u.push(f),p.push(m)}return u.concat(p)}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-23 16:57:42
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\SwallowTailSquadCombat.js
   */
// SwallowTailSquadCombat: 燕尾分队战斗行动
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(o,l,h,u/p),f=y.length,m=[i].concat(y.slice(0,f/2));m.push(l);var g=[r].concat(y.slice(f/2,f));g.push(h),m=getQBSplinePoints(m),g=getQBSplinePoints(g);var v=m.concat(s,g.reverse(),[d,m[0]]);return t.push({type:"polygon",points:v}),t.push({type:"line",points:v,outlineStyle:!0}),t}function getSwallowTailSquadCombatFitPoints(e){var t=[],i=function getTailPoints(e){var t=getBaseLength(e),i=.1*t,r=getThirdPoint(e[1],e[0],he.HALF_PI,i,!1);r.push(getHeightByGetThirdPoint(e[1],e[0],r,he.HALF_PI));var n=getThirdPoint(e[1],e[0],he.HALF_PI,i,!0);n.push(getHeightByGetThirdPoint(e[1],e[0],n,he.HALF_PI));var o=1*i,s=getThirdPoint(e[1],e[0],0,o,!0);return s.push(getHeightByGetThirdPoint(e[1],e[0],s,0)),[r,s,n]}(e),r=function getArrowHeadPoints(e,t,i,r,n,o,s){var l=getBaseLength(e),h=l*r,u=e[e.length-1],p=h*n,c=h*s,d=h*o,y=getThirdPoint(e[e.length-2],u,0,h,!0);y.push(getHeightByGetThirdPoint(e[e.length-2],u,y,0));var f=getThirdPoint(e[e.length-2],u,0,d,!0);f.push(getHeightByGetThirdPoint(e[e.length-2],u,f,0));var m=getThirdPoint(u,y,he.HALF_PI,p,!1);m.push(getHeightByGetThirdPoint(u,y,m,he.HALF_PI));var g=getThirdPoint(u,y,he.HALF_PI,p,!0);g.push(getHeightByGetThirdPoint(u,y,g,he.HALF_PI));var v=getThirdPoint(u,f,he.HALF_PI,c,!1);v.push(getHeightByGetThirdPoint(u,f,v,he.HALF_PI));var P=getThirdPoint(u,f,he.HALF_PI,c,!0);return P.push(getHeightByGetThirdPoint(u,f,P,he.HALF_PI)),[v,m,u,g,P]}(e,i[0],i[2],.18,.3,.85,.15),n=r[0],o=r[4],s=function getArrowBodyPoints(e,t,i,r){for(var n=wholeDistance(e),o=getBaseLength(e)*r,s=distance(t,i),l=(o-s)/2,h=0,u=[],p=[],c=1;c<e.length-1;c++){var d=getAngleOfThreePoints(e[c-1],e[c],e[c+1])/2,y=(o/2-(h+=distance(e[c-1],e[c]))/n*l)/Math.sin(d),f=getThirdPoint(e[c-1],e[c],Math.PI-d,y,!0);f.push(getHeightByGetThirdPoint(e[c-1],e[c],f,Math.PI-d));var m=getThirdPoint(e[c-1],e[c],d,y,!1);m.push(getHeightByGetThirdPoint(e[c-1],e[c],m,d)),u.push(f),p.push(m)}return u.concat(p)}
/**
   * Takes coordinates and properties (optional) and returns a new {@link Point} feature.
   *
   * @module turf/point
   * @category helper
   * @param {number} longitude position west to east in decimal degrees
   * @param {number} latitude position south to north in decimal degrees
   * @param {Object} properties an Object that is used as the {@link Feature}'s
   * properties
   * @return {Point} a Point feature
   * @example
   * var pt1 = turf.point([-75.343, 39.984]);
   *
   * //=pt1
   */(e,n,o,.1),l=s.length,h=[i[0]].concat(s.slice(0,l/2));h.push(n);var u=[i[2]].concat(s.slice(l/2,l));u.push(o),h=getQBSplinePoints(h),u=getQBSplinePoints(u);var p=h.concat(r,u.reverse(),[i[1],h[0]]);
// resultPoints.push(resultPoints[0]);
return t.push({type:"polygon",points:p}),t.push({type:"line",points:p,outlineStyle:!0}),t}var ue=Array.isArray||function(e){return"[object Array]"===Object.prototype.toString.call(e)},pe=getDefaultExportFromCjs((function(e,t){if(!ue(e))throw new Error("Coordinates must be an array");if(e.length<2)throw new Error("Coordinates must be at least 2 numbers long");return{type:"Feature",geometry:{type:"Point",coordinates:e},properties:t||{}}}));function calculate15200Components(e){var t=[],i=.04*wholeDistance(e);t.push({type:"line",points:e});
// 按照1除以6进行划分每个点位置在0.16的倍数,在0.16倍数前后移动0.02倍
var r=getScalePointByLines(e,.14),n=getThirdPoint(r[r.length-2],r[r.length-1],he.HALF_PI,i,!1);n.push(r[r.length-1][2]),t.push({type:"line",points:[r[r.length-1],n]});var o=getScalePointByLines(e,.18),s=getThirdPoint(o[o.length-2],o[o.length-1],he.HALF_PI,i,!1);s.push(o[o.length-1][2]),t.push({type:"line",points:[o[o.length-1],s]});var l=getScalePointByLines(e,.3),h=getThirdPoint(l[l.length-2],l[l.length-1],he.HALF_PI,i,!1);h.push(l[l.length-1][2]),t.push({type:"line",points:[l[l.length-1],h]});var u=getScalePointByLines(e,.34),p=getThirdPoint(u[u.length-2],u[u.length-1],he.HALF_PI,i,!1);p.push(u[u.length-1][2]),t.push({type:"line",points:[u[u.length-1],p]});var c=getScalePointByLines(e,.46),d=getThirdPoint(c[c.length-2],c[c.length-1],he.HALF_PI,i,!1);d.push(c[c.length-1][2]),t.push({type:"line",points:[c[c.length-1],d]});var y=getScalePointByLines(e,.5),f=getThirdPoint(y[y.length-2],y[y.length-1],he.HALF_PI,i,!1);f.push(y[y.length-1][2]),t.push({type:"line",points:[y[y.length-1],f]});var m=getScalePointByLines(e,.62),g=getThirdPoint(m[m.length-2],m[m.length-1],he.HALF_PI,i,!1);g.push(m[m.length-1][2]),t.push({type:"line",points:[m[m.length-1],g]});var v=getScalePointByLines(e,.66),P=getThirdPoint(v[v.length-2],v[v.length-1],he.HALF_PI,i,!1);P.push(v[v.length-1][2]),t.push({type:"line",points:[v[v.length-1],P]});var _=getScalePointByLines(e,.78),w=getThirdPoint(_[_.length-2],_[_.length-1],he.HALF_PI,i,!1);w.push(_[_.length-1][2]),t.push({type:"line",points:[_[_.length-1],w]});var T=getScalePointByLines(e,.82),k=getThirdPoint(T[T.length-2],T[T.length-1],he.HALF_PI,i,!1);return k.push(T[T.length-1][2]),t.push({type:"line",points:[T[T.length-1],k]}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-12-01 15:33:11
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\standardSymbol\30000.js
   */
// 步兵进攻队形
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */
/*
   * @Author: lsw
   * @Date: 2023-09-15 16:40:52
   * @LastEditTime: 2024-06-07 10:40:12
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\data\GetFitPointByControlPoints.js
   */
/**
   * 根据控制点，返回拟合点
   * @param {{}} options  标号的标绘信息
   * @param {string}                        options.type                            标绘符号类型
   * @param {string}                        options.subType                         标号名称类型
   * @param {string}                        options.code                            标绘符号编码
   * @param {style}                         options.style                           标绘符号样式
   * @param {Array} controlPoints 标号鼠标控制点
   * @param {minemap.Map} map minemap地图实例化对象
   * @param {Array} modifyPoints 标号自定义控制点
   * @param {Boolean} modifyPoints 是否绘制或是编辑的状态
   *
   * @return {Array} 标号组成的部分，比如线和线对应的点，面和面对应的点
   */
function getFitPointsByControlPoints(e,t,i,r,o){e.type;var s=e.subType,l=e.code,h=e.style;
// 这里区分下标号，通过标号类型或是code等特殊标识，根据控制点获取拟合点：比如两个点绘制圆，圆上点就是通过接口返回
if(s)switch(s){case"circle":return function getCircleFitPoints(e){var t=[];
// 这里需要看下是不是需要抽成一个方法，min和max控制点
if(e.length<2)return[];for(var i=-1/0,r=0;r<e.length;r++)i<e[r][2]&&(i=e[r][2]);for(var n,o=e.slice(),s=mercatorDistance(wgsToMercator(o[0]),wgsToMercator(o[1])),l=wgsToMercator(o[0]),h=[],u=0;u<=he.FITTING_COUNT;u++){n=2*Math.PI*u/he.FITTING_COUNT;var p=mercatorToWGS([l[0]+s*Math.cos(n),l[1]+s*Math.sin(n)]);p.push(i),// 放进同一高度, 需要定义一个同一高度
h.push(p)}return t.push({type:"polygon",points:h}),t.push({type:"line",points:h,outlineStyle:!0}),t.push({type:"point",points:[e[0]]}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-13 10:25:21
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\polygon.js
   */
// polygon: 面
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t);case"polygon":return function getPolygonFitPoints(e){var t=[];if(e.length<3)return t.push({type:"line",points:e,outlineStyle:!0}),t;var i=getControlPointsCenter(e),r=e.slice();return r.push(r[0]),t.push({type:"polygon",points:r}),t.push({type:"line",points:r,outlineStyle:!0}),t.push({type:"point",points:[i]}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-09-26 15:45:15
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\Polyline.js
   */
// polygon: 线
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t);case"polyline":return function getPolylineFitPoints(e){var t=[];return t.push({type:"line",points:e}),t}(t);case"arc":return getArcFitPoints(t);case"rectangle":return function getRectangleFitPoints(e){var t=[],i=getControlPointsCenter(e),r=e[0],n=e[1],o=Math.min(r[0],n[0]),s=Math.max(r[0],n[0]),l=Math.min(r[1],n[1]),h=Math.max(r[1],n[1]),u=[o,h,r[2]],p=[u,[s,h,r[2]],[s,l,r[2]],[o,l,r[2]],u];return t.push({type:"polygon",points:p}),t.push({type:"line",points:p,outlineStyle:!0}),t.push({type:"point",points:[i]}),t}
/*
   * @Author: lsw
   * @Date: 2023-10-20 10:32:58
   * @LastEditTime: 2023-11-20 10:24:46
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\AssaultDirection.js
   */
// AssaultDirection: 突击方向
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t);case"assaultDirection":return function getAssaultDirectionFitPoints(e){var t=[],i=e[0],r=e[1],n=getBaseLength(e),o=.2*n,s=.25*n,l=.3*n,h=getThirdPoint(r,i,he.HALF_PI,o,!0);h.push(getHeightByGetThirdPoint(r,i,h,he.HALF_PI));var u=getThirdPoint(r,i,he.HALF_PI,o,!1);u.push(getHeightByGetThirdPoint(r,i,u,he.HALF_PI));var p=getThirdPoint(i,r,Math.PI/4,l,!1);p.push(getHeightByGetThirdPoint(i,r,p,Math.PI/4));var c=getThirdPoint(i,r,Math.PI/4,l,!0);c.push(getHeightByGetThirdPoint(i,r,c,Math.PI/4));var d=getThirdPoint(i,r,.17741*Math.PI,s,!1);d.push(getHeightByGetThirdPoint(i,r,d,.17741*Math.PI));var y=getThirdPoint(i,r,.17741*Math.PI,s,!0);y.push(getHeightByGetThirdPoint(i,r,y,.17741*Math.PI));var f=[h,d,p,r,c,y,u,h];return t.push({type:"polygon",
// 返回类型
points:f}),t.push({type:"line",
// 返回类型
points:f,
// 返回拟合点,
outlineStyle:!0}),t}(t);case"attackDirection":return getAttackDirectionFitPoints(t);case"curve":return function getCurveFitPoints(e){var t=[];if(e.length<=2)return t.push({type:"line",points:e}),t;var i=getCurvePoints(.3,e);return t.push({type:"line",points:i}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-20 10:20:38
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\CurveArrow.js
   */
// curveArrow: 曲线箭头
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t);case"curveArrow":return function getCurveArrowFitPoints(e,t){
// 计算箭头,默认箭身30像素
var i=t.getCenter(),r=t.project([i.lng,i.lat]),n=wholeDistance([t.unproject([r.x-15,r.y]).toArray(),t.unproject([r.x+15,r.y]).toArray()]),o=[];if(2===e.length){o.push({points:e,type:"line"});var s,l,h=wholeDistance(e);// 箭头两侧的两个点
h>n?((s=getThirdPoint(e[0],e[1],15/180*Math.PI,n,!0)).push(getHeightByGetThirdPoint(e[0],e[1],s,15/180*Math.PI)),(l=getThirdPoint(e[0],e[1],15/180*Math.PI,n,!1)).push(getHeightByGetThirdPoint(e[0],e[1],l,15/180*Math.PI))):((s=getThirdPoint(e[0],e[1],15/180*Math.PI,.2*h,!0)).push(getHeightByGetThirdPoint(e[0],e[1],s,15/180*Math.PI)),(l=getThirdPoint(e[0],e[1],15/180*Math.PI,.2*h,!1)).push(getHeightByGetThirdPoint(e[0],e[1],l,15/180*Math.PI))),o.push({points:[s,e[1],l],type:"line"})}else{var u=getCurvePoints(.3,e);o.push({points:u,type:"line"});var p,c,d=wholeDistance(u);// 箭头两侧的两个点
d>n?(
// getThirdPoint(startPnt, endPnt, angle, distance, clockWise)
p=getThirdPoint(u[u.length-2],e[e.length-1],15/180*Math.PI,n,!0),c=getThirdPoint(u[u.length-2],e[e.length-1],15/180*Math.PI,n,!1)):(p=getThirdPoint(u[u.length-2],e[e.length-1],15/180*Math.PI,.2*d,!0),c=getThirdPoint(u[u.length-2],e[e.length-1],15/180*Math.PI,.2*d,!1)),p.push(e[e.length-1][2]),c.push(e[e.length-1][2]),o.push({points:[p,e[e.length-1],c],type:"line"})}return o}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-01 11:05:21
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\CurveSurface.js
   */
// curvedSurface: 曲线面
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t,i);case"curvedSurface":return function getCurvedSurfaceFitPoints(e){var t=[];if(e.length<=2)return t.push({points:e,type:"line",outlineStyle:!0}),t;var i=e.slice();i.push(i[0],i[1]);for(var r=[],n=0;n<i.length-2;n++){var o=getBisectorNormals(.3,i[n],i[n+1],i[n+2]);r=r.concat(o)}var s=r.length;r=[r[s-1]].concat(r.slice(0,s-1));for(var l=[],h=0;h<i.length-2;h++){var u=i[h],p=i[h+1];l.push(u);for(var c=0;c<=he.FITTING_COUNT;c++){var d=getCubicValue(c/he.FITTING_COUNT,u,r[2*h],r[2*h+1],p);l.push(d)}l.push(p)}return t.push({points:l,type:"polygon"}),t.push({points:l,type:"line",outlineStyle:!0}),t}(t);case"ellipse":return getEllipseFitPoints(t);case"fineArrow":return function getFineArrowFitPoints(e){
// 暂时没有没想好这里的参数是不是写到配置文件
var t=[],i=Math.PI/8.5,r=Math.PI/13,n=e[0],o=e[1],s=getBaseLength(e),l=.15*s,h=.2*s,u=.25*s,p=getThirdPoint(o,n,he.HALF_PI,l,!0);
// 计算数量积
p.push(n[2]);var c=getThirdPoint(o,n,he.HALF_PI,l,!1);c.push(n[2]);var d=getThirdPoint(n,o,i,u,!1);d.push(getHeightByGetThirdPoint(n,o,d,i));var y=getThirdPoint(n,o,i,u,!0);y.push(getHeightByGetThirdPoint(n,o,y,i));var f=getThirdPoint(n,o,r,h,!1);f.push(getHeightByGetThirdPoint(n,o,f,r));var m=getThirdPoint(n,o,r,h,!0);m.push(getHeightByGetThirdPoint(n,o,m,r));var g=[p,f,d,o,y,m,c,p];return t.push({type:"polygon",points:g}),t.push({type:"line",points:g,outlineStyle:!0}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-20 10:19:20
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\FineStraightArrow.js
   */
// fineStraightArrow: 细直箭头
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t);case"fineStraightArrow":return function getFineStraightArrowFitPoints(e){var t=3e6,i=[],r=e[0],n=e[1],o=distance(r,n)/5;o=o>t?t:o;var s=getThirdPoint(r,n,Math.PI/6,o,!1);s.push(getHeightByGetThirdPoint(r,n,s,Math.PI/6));var l=getThirdPoint(r,n,Math.PI/6,o,!0);return l.push(getHeightByGetThirdPoint(r,n,l,Math.PI/6)),
// const resultPoints = [points1, points2, leftPnt, points2, rightPnt];
i.push({type:"line",points:[r,n]}),i.push({type:"line",points:[s,n,l]}),i}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-09-18 11:13:20
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\FreehandLine.js
   */
// freehandLine: 自由线
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t);case"freehandLine":return function getFreehandLineFitPoints(e){var t=[];return t.push({type:"line",points:e}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-10-07 16:13:51
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\FreehandPolygon.js
   */
// freehandPolygon: 自由面
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t);case"freehandPolygon":return function getFreehandPolygonFitPoints(e){var t=[];if(2===e.length)return t.push({type:"line",points:e,outlineStyle:!0}),t;var i=e.slice();return i.push(i[0]),t.push({type:"polygon",points:i}),t.push({type:"line",points:i,outlineStyle:!0}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-16 10:50:51
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\GatheringPlace.js
   */
// gatheringPlace: 聚集地
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t);case"gatheringPlace":return function getGatheringPlaceFitPoints(e){var t=[],i=e.slice(),r=middlePoint(i[0],i[1]);if(2===e.length){var n=distance(i[0],r)/.9,o=getThirdPoint(i[0],r,he.HALF_PI,n,!0);o.push(r[2]),i=[i[0],o,i[1]]}i.push(r,i[0],i[1]);for(var s,l,h=[],u=0;u<i.length-2;u++){var p=getBisectorNormals(.3,s=i[u],l=i[u+1],i[u+2]);h=h.concat(p)}var c=h.length;h=[h[c-1]].concat(h.slice(0,c-1));for(var d=[],y=0;y<i.length-2;y++){s=i[y],l=i[y+1],d.push(s);for(var f=0;f<=he.FITTING_COUNT;f++){var m=getCubicValue(f/he.FITTING_COUNT,s,h[2*y],h[2*y+1],l);d.push(m)}d.push(l)}return t.push({type:"polygon",points:d}),t.push({type:"line",points:d,outlineStyle:!0}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-16 09:50:53
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\LeaderText.js
   */
// leaderText: 引线文本
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t);case"leaderText":return function getLeaderTextFitPoints(e,t,i,r){var n,o,s=[],l=e.slice(),h=l[0],u=l[1],p=Math.min(h[0],u[0]),c=Math.max(h[0],u[0]),d=Math.min(h[1],u[1]),y=Math.max(h[1],u[1]),f=[p,y,h[2]],m=[c,y,h[2]],g=[c,d,h[2]],v=[p,d,h[2]];
// 加判断，如果是两个点，生成第三个点，
h[0]===f[0]&&h[1]===f[1]&&(isClockWise(h,m,g)?(n=h,o=m):(n=m,o=h)),h[0]===m[0]&&h[1]===m[1]&&(isClockWise(h,g,v)?(n=v,o=g):(n=g,o=v)),h[0]===g[0]&&h[1]===g[1]&&(isClockWise(h,v,f)?(n=g,o=v):(n=v,o=g)),h[0]===v[0]&&h[1]===v[1]&&(isClockWise(h,f,m)?(n=m,o=f):(n=f,o=m));var P=t.project(n),_=t.project(o),w=Math.sqrt(Math.pow(Math.abs(_.x-P.x),2)+Math.pow(Math.abs(_.y-P.y),2));
// 矩形
s.push({points:[f,m,g,v,f],type:"polygon"}),
// 矩形转成线框
s.push({points:[f,m,g,v,f],type:"line"});var T=[(c+p)/2,d,h[2]],k=wholeDistance([T,v]);if(r){var M=getThirdPoint(T,v,75/180*Math.PI,k/2,!1);M.push(h[2]),s.push({points:[M,T],type:"line"}),i[0]=M}else{
// 需要判断线在哪个方向
var O;
// 第三个点的线,需要判断第三个点是不是在包围框内
i[0][0]<=c&&i[0][0]>=p&&i[0][1]<=y&&i[0][1]>=d||(i[0][0]<p?O=[p,(y+d)/2,h[2]]:i[0][0]>c?O=[c,(y+d)/2,h[2]]:i[0][1]<d?O=[(c+p)/2,d,h[2]]:i[0][1]>y&&(O=[(c+p)/2,y,h[2]]),s.push({points:[i[0],O],type:"line"}))}
// 文字
return s.push({points:[f],
// 兼容只有一个文字点击绘制
type:"point",symbolStyle:{textJustify:"left",anchor:"top-left",textMaxWidth:w}}),s}
/**
   * @description: 修改其他比例点，可以达到标号改变的点
   * @param {Array} points 比例点
   * @param {number} index 控制点在this.controlPoints中的索引
   */(t,i,r,o);case"lune":
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2024-02-19 17:43:32
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\Lune.js
   */
// lune: 弓形
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */
return function getLuneFitPoints(e){var t=[];if(e.length<=2)return t.push({type:"line",points:e,outlineStyle:!0}),t;for(var i=-1/0,r=0;r<e.length;r++)i<e[r][2]&&(i=e[r][2]);var n,o,s=wgsToMercator(e[0]),l=wgsToMercator(e[1]),h=wgsToMercator(e[2]),u=getCircleCenterOfThreePoints(s,l,h),p=mercatorDistance(s,u),c=getAzimuth(s,u),d=getAzimuth(l,u);isClockWise(s,l,h)?(n=d,o=c):(n=c,o=d);var y=getArcPoints(u,p,n,o);y.push(y[0]);for(var f=[],m=0;m<y.length;m++)f.push([y[m][0],y[m][1],i]);return t.push({type:"polygon",points:f}),t.push({type:"line",points:f,outlineStyle:!0}),t}(t);case"pincerArrow":return getPincerArrowFitPoints(t);case"sector":return function getSectorFitPoints(e){var t=[];if(2===e.length)return t.push({type:"line",points:e,outlineStyle:!0}),t;if(3===e.length){for(var i=-1/0,r=0;r<e.length;r++)i<e[r][2]&&(i=e[r][2]);var n=e[0],o=e[1],s=e[2],l=mercatorDistance(wgsToMercator(o),wgsToMercator(n)),h=getAzimuth(wgsToMercator(o),wgsToMercator(n)),u=getAzimuth(wgsToMercator(s),wgsToMercator(n)),p=getArcPoints(wgsToMercator(n),l,h,u);p.push(n);for(var c=[],d=0;d<p.length;d++)c.push([p[d][0],p[d][1],i]);return c.push(c[0]),t.push({type:"polygon",points:c}),t.push({type:"line",points:c,outlineStyle:!0}),t.push({type:"point",points:[e[0]]}),t}}(t);case"squadCombat":return getSquadCombatFitPoints(t);case"swallowTailAttackDirection":return getSwallowTailAttackDirectionFitPoints(t);case"swallowTailSquadCombat":return getSwallowTailSquadCombatFitPoints(t);case"parallelLine":
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */
return function getParallelLineFitPoints(e,t,i){var r=[],o=bearing(pe([e[0][0],e[0][1],e[0][2]]),pe([e[1][0],e[1][1],e[1][2]])),s=o+90,l=o-90,h=1;i.gapDistance&&(h=i.gapDistance);for(var u=transformTranslate(n(_toConsumableArray(e)),h,s).geometry.coordinates,p=transformTranslate(n(_toConsumableArray(e)),h,l).geometry.coordinates,c=0// 默认单位是KM
;c<=e.length-1;c++)u[c][2]=e[c][2],p[c][2]=e[c][2];return r.push({type:"line",points:u}),r.push({type:"line",points:p}),r}
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t,0,h);case"parallelogram":return function getParallelogramFitPoints(e){var t=[];if(2===e.length)return t.push({type:"line",points:e,outlineStyle:!0}),t;var i=minemap.Transforms.cartographicToCartesian3(_construct(minemap.Math.Vector3,_toConsumableArray(e[0]))),r=minemap.Transforms.cartographicToCartesian3(_construct(minemap.Math.Vector3,_toConsumableArray(e[1]))),n=minemap.Transforms.cartographicToCartesian3(_construct(minemap.Math.Vector3,_toConsumableArray(e[2]))),o=[i[0]-r[0],i[1]-r[1],i[2]-r[2]],s=[n[0]-r[0],n[1]-r[1],n[2]-r[2]],l=[o[0]+s[0]+r[0],o[1]+s[1]+r[1],o[2]+s[2]+r[2]],h=minemap.Transforms.cartesian3ToCartographic(_construct(minemap.Math.Vector3,l)),u=e.slice();return u.push(h),u.push(e[0]),t.push({type:"polygon",points:u}),t.push({type:"line",points:u,outlineStyle:!0}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-28 14:15:37
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\RegularPolygon.js
   */
// RegularPolygon: 正多边形
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t);case"regularPolygon":return function getRegularPolygonFitPoints(e){var t=[];if(!(e.length<2)){
// 根据位置点个数n，可以得到绘制的多边形式是n+1的多边形
var i=e.length,r=360/(i+1),n=bearing(pe(e[0]),pe(e[e.length-1]));
// 根据第一个位置点是圆心点，根据两点的长度和角度，计算其他构成的点
n<0&&(n+=360);for(var o=mercatorDistance(wgsToMercator(e[0]),wgsToMercator(e[e.length-1])),s=wgsToMercator(e[0]),l=[],h=0;h<=i+1;h++){var u=minemap.Math.toRadians(r*h+n),p=mercatorToWGS([s[0]+o*Math.sin(u),s[1]+o*Math.cos(u)]);p.push(e[0][2]),// 放进同一高度, 需要定义一个同一高度
l.push(p)}return t.push({type:"polygon",points:l}),t.push({type:"line",points:l,outlineStyle:!0}),t}}
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t);case"trapezoid":return function getTrapezoidFitPoints(e){var t=[];if(!(e.length<2)){if(2===e.length)return t.push({type:"line",points:e,outlineStyle:!0}),t;
// https://blog.csdn.net/liqiangeastsun/article/details/119456917
var i,r,o,s,l=e.slice(),h=minemap.Transforms.cartographicToCartesian3(_construct(minemap.Math.Vector3,_toConsumableArray(l[0]))),u=minemap.Transforms.cartographicToCartesian3(_construct(minemap.Math.Vector3,_toConsumableArray(l[1]))),p=minemap.Transforms.cartographicToCartesian3(_construct(minemap.Math.Vector3,_toConsumableArray(l[2])));// 半径
// 第二个点为圆心, 暂时用经纬做成平面
// center = new minemap.Math.Vector3(...cartesian2);
// 第一个和第三个点组成半径,
i=distance(l[0],l[2]),o=_construct(minemap.Math.Vector3,_toConsumableArray(h)),
//第2个点减去第3个点组成方向
r=new minemap.Math.Vector3(u[0]-p[0],u[1]-p[1],u[2]-p[2]).normalize();var c=parseFloat(distance(l[0],l[1])),d=new minemap.Math.Vector3(u[0]-h[0],u[1]-h[1],u[2]-h[2]),y=minemap.Math.Vector3.dot(d,r),f=Math.sqrt(Math.pow(i,2)-Math.pow(c,2)+Math.pow(y,2)),m=y-f;
// PO向量
Math.abs(m)<1e-6&&(m=y+f);var g=minemap.Math.Vector3.add(o,minemap.Math.Vector3.multiplyByScalar(r,m,new minemap.Math.Vector3),new minemap.Math.Vector3),v=minemap.Transforms.cartesian3ToCartographic(g);return l.push(v),(s=lineIntersect(n([l[0],l[1]]),n([l[2],l[3]])).features.length>0?[l[0],l[3],l[1],l[2]]:l).push(s[0]),t.push({type:"polygon",points:s}),t.push({type:"line",points:s,outlineStyle:!0}),t}}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2024-06-11 14:23:17
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\fence.js
   */
// fence: 围栏
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t);case"wall":return function getFenceFitPoints(e){var t=[];return e.length<2||t.push({type:"wall",points:e}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2024-06-11 14:22:26
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\baseSymbol\FenceClose.js
   */
// fence: 闭合围栏
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t);case"wallClose":return function getFenceCloseFitPoints(e){var t=[];if(e.length<3)return t.push({type:"wall",points:e}),t;var i=e.slice();return i.push(i[0]),t.push({type:"wall",points:i}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-30 15:39:21
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\standardSymbol\15200.js
   */
// 战壕
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t);default:return null}else if(l)
// 因为标号可以细分，所以这个判断暂时这样，后期还需要一个参数
switch(l){case 31300:
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-11-29 14:13:01
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\standardSymbol\31300.js
   */
// 拦阻射击
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */
return function get31300FitPoints(e,t){var i,r=[],n=t.getCenter(),o=t.project([n.lng,n.lat]),s=wholeDistance([t.unproject([o.x-15,o.y]).toArray(),t.unproject([o.x+15,o.y]).toArray()]),l=getBaseLength(e);i=l>s?s:.2*l;var h=getThirdPoint(e[0],e[1],he.HALF_PI,i,!0);h.push(e[1][2]);var u=getThirdPoint(e[0],e[1],he.HALF_PI,i,!1);u.push(e[1][2]);var p=getThirdPoint(e[1],e[0],he.HALF_PI,i,!0);p.push(e[0][2]);var c=getThirdPoint(e[1],e[0],he.HALF_PI,i,!1);return c.push(e[0][2]),r.push({type:"line",points:e}),r.push({type:"line",points:[h,u]}),r.push({type:"line",points:[c,p]}),r}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2024-01-18 16:45:27
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\standardSymbol\21800.js
   */
// 21800 侦察监视区
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   */(t,i);case 3e4:return function get30000FitPoints(e,t){
// 计算箭头,默认箭身30像素
var i=t.getCenter(),r=t.project([i.lng,i.lat]),n=wholeDistance([t.unproject([r.x-15,r.y]).toArray(),t.unproject([r.x+15,r.y]).toArray()]),o=[];if(2===e.length){o.push({points:e,type:"line"});var s=wholeDistance(e);if(s/2>n){var l=middlePoint(e[0],e[1]),h=getThirdPoint(e[0],l,he.HALF_PI,n,!1);h.push(l[2]),o.push({type:"line",points:[h,l]});var u=getThirdPoint(l,h,15/180*Math.PI,n/3,!1);u.push(l[2]);var p=getThirdPoint(l,h,15/180*Math.PI,n/3,!0);return p.push(l[2]),o.push({type:"line",points:[u,h,p]}),o}var c=middlePoint(e[0],e[1]),d=getThirdPoint(e[0],c,he.HALF_PI,.2*s,!1);d.push(c[2]),o.push({type:"line",points:[d,c]});var y=getThirdPoint(c,d,15/180*Math.PI,.1*s,!1);y.push(c[2]);var f=getThirdPoint(c,d,15/180*Math.PI,.1*s,!0);return f.push(c[2]),o.push({type:"line",points:[y,d,f]}),o}var m=getCurvePoints(.3,e);o.push({points:m,type:"line"});var g=getScalePointByLines(m,.5),v=wholeDistance(m);if(v/2>n){var P=getThirdPoint(g[g.length-1],g[g.length-2],he.HALF_PI,n,!0);P.push(g[g.length-1][2]),o.push({type:"line",points:[P,g[g.length-1]]});var _=getThirdPoint(g[g.length-1],P,15/180*Math.PI,n/3,!1);_.push(P[2]);var w=getThirdPoint(g[g.length-1],P,15/180*Math.PI,n/3,!0);w.push(P[2]),o.push({type:"line",points:[w,P,_]})}else{var T=getThirdPoint(g[g.length-1],g[g.length-2],he.HALF_PI,.2*v,!0);T.push(g[g.length-1][2]),o.push({type:"line",points:[T,g[g.length-1]]});var k=getThirdPoint(g[g.length-1],T,15/180*Math.PI,.1*v,!1);k.push(T[2]);var M=getThirdPoint(g[g.length-1],T,15/180*Math.PI,.1*v,!0);M.push(T[2]),o.push({type:"line",points:[M,T,k]})}return o}(t,i);case 15200:return function get15200FitPoints(e){return 2===e.length?calculate15200Components(e):calculate15200Components(getCurvePoints(.3,e))}(t);case 21800:return function get21800FitPoints(e){var t=[],i=wholeDistance(e),r=getThirdPoint(e[0],e[1],he.HALF_PI,i/2,!1);r.push(e[1][2]);var n=getThirdPoint(e[0],e[1],he.HALF_PI,i/2,!0);n.push(e[1][2]);var o=getThirdPoint(e[1],e[0],he.HALF_PI,i/2,!1);o.push(e[0][2]);var s=getThirdPoint(e[1],e[0],he.HALF_PI,i/2,!0);s.push(e[0][2]);var l=getThirdPoint(e[1],r,he.HALF_PI,i/5,!1);l.push(e[1][2]);var h=getThirdPoint(e[1],n,he.HALF_PI,i/5,!0);h.push(e[1][2]);var u=getThirdPoint(e[0],o,he.HALF_PI,i/5,!1);u.push(e[0][2]);var p=getThirdPoint(e[0],s,he.HALF_PI,i/5,!0);return p.push(e[0][2]),t.push({type:"line",points:[u,o,s,p]}),t.push({type:"line",points:[h,n,r,l]}),t}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:38:20
   * @LastEditTime: 2023-12-01 14:51:05
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\standardSymbol\21400.js
   */
// 徒步行军纵队
/**
   * @description: 根据控制点，计算拟合点
   * @param {Array} points 控制点
   * @param {Object} map   minemap的实例化对象
   */(t);case 21400:return function get21400FitPoints(e,t){
// 计算箭头,默认箭身30像素
var i=t.getCenter(),r=t.project([i.lng,i.lat]),o=wholeDistance([t.unproject([r.x-15,r.y]).toArray(),t.unproject([r.x+15,r.y]).toArray()]),s=[];if(2===e.length){var l,h,u=wholeDistance(e);// 箭头两侧的两个点
u>o?((l=getThirdPoint(e[0],e[1],15/180*Math.PI,o,!0)).push(getHeightByGetThirdPoint(e[0],e[1],l,15/180*Math.PI)),(h=getThirdPoint(e[0],e[1],15/180*Math.PI,o,!1)).push(getHeightByGetThirdPoint(e[0],e[1],h,15/180*Math.PI))):((l=getThirdPoint(e[0],e[1],15/180*Math.PI,.2*u,!0)).push(getHeightByGetThirdPoint(e[0],e[1],l,15/180*Math.PI)),(h=getThirdPoint(e[0],e[1],15/180*Math.PI,.2*u,!1)).push(getHeightByGetThirdPoint(e[0],e[1],h,15/180*Math.PI)));
// 判断相交
var p=lineIntersect(n([e[0],e[1]]),n([l,h]));p.features[0].geometry.coordinates.push(l[2]),s.push({type:"line",points:[e[0],p.features[0].geometry.coordinates]}),s.push({points:[l,e[1],h,l],type:"polygon"}),s.push({points:[l,e[1],h,l],type:"line",outlineStyle:!0})}else{var c,d,y=getCurvePoints(.3,e),f=wholeDistance(y);// 箭头两侧的两个点
f>o?(c=getThirdPoint(y[y.length-2],e[e.length-1],15/180*Math.PI,o,!0),d=getThirdPoint(y[y.length-2],e[e.length-1],15/180*Math.PI,o,!1)):(c=getThirdPoint(y[y.length-2],e[e.length-1],15/180*Math.PI,.2*f,!0),d=getThirdPoint(y[y.length-2],e[e.length-1],15/180*Math.PI,.2*f,!1));for(var m=0;m<y.length;m++)y[m][2]=e[0][2];if(c.push(e[e.length-1][2]),d.push(e[e.length-1][2]),distance(e[e.length-1],e[e.length-2])<o)
// 最后两个控制点的距离小于箭身的距离不能裁剪，
s.push({type:"line",points:y});else{var g=getScalePointByLines(y,1-Math.cos(15/180)*o/f),v=lineIntersect(n([g[g.length-1],e[e.length-1]]),n([c,d]));
// 判断相交
if(v.features[0]){var P=v.features[0].geometry.coordinates;P.push(g[g.length-1][2]),g.push(P),s.push({type:"line",points:g})}else s.push({type:"line",points:g})}s.push({points:[c,e[e.length-1],d,c],type:"polygon"}),s.push({points:[c,e[e.length-1],d,c],type:"line",outlineStyle:!0})}return s}(t,i);default:return null}}
/*
   * @Author: lsw
   * @Date: 2023-09-15 16:40:52
   * @LastEditTime: 2023-10-25 15:17:10
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\data\modifyPoints.js
   */
// import { getCircleFitPoints } from "../plotArithmetic/baseSymbol/Circle";
// import { getPolygonFitPoints } from "../plotArithmetic/baseSymbol/polygon";
// import { getPolylineFitPoints } from "../plotArithmetic/baseSymbol/Polyline";
// import { getArcFitPoints } from "../plotArithmetic/baseSymbol/Arc";
// import { getRectangleFitPoints } from "../plotArithmetic/baseSymbol/Rectangle";
// import { getAssaultDirectionFitPoints } from "../plotArithmetic/baseSymbol/AssaultDirection";
// import { getAttackDirectionFitPoints } from "../plotArithmetic/baseSymbol/AttackDirection";
// import { getCurveFitPoints } from "../plotArithmetic/baseSymbol/Curve";
// import { getCurveArrowFitPoints } from "../plotArithmetic/baseSymbol/CurveArrow";
// import { getCurveSurfaceFitPoints } from "../plotArithmetic/baseSymbol/CurveSurface";
// import { getEllipseFitPoints } from "../plotArithmetic/baseSymbol/Ellipse";
// import { getFineArrowFitPoints } from "../plotArithmetic/baseSymbol/FineArrow";
// import { getFineStraightArrowFitPoints } from "../plotArithmetic/baseSymbol/FineStraightArrow";
// import { getFreehandLineFitPoints } from "../plotArithmetic/baseSymbol/FreehandLine";
// import { getFreehandPolygonFitPoints } from "../plotArithmetic/baseSymbol/FreehandPolygon";
// import { getGatheringPlaceFitPoints } from "../plotArithmetic/baseSymbol/GatheringPlace";
// import { getLeaderTextFitPoints } from "../plotArithmetic/baseSymbol/LeaderText";
// import { getLuneFitPoints } from "../plotArithmetic/baseSymbol/Lune";
// import { getPincerArrowFitPoints } from "../plotArithmetic/baseSymbol/PincerArrow";
// import { getSectorFitPoints } from "../plotArithmetic/baseSymbol/Sector";
// import { getSquadCombatFitPoints } from "../plotArithmetic/baseSymbol/SquadCombat";
// import { getSwallowTailAttackDirectionFitPoints } from "../plotArithmetic/baseSymbol/SwallowTailAttackDirection";
// import { getSwallowTailSquadCombatFitPoints } from "../plotArithmetic/baseSymbol/SwallowTailSquadCombat";
/**
   * @description: 根据控制点，返回拟合点
   * @param {Object} options  标号的标识信息
   * @param {Array} controlPoints 标号控制点
   *
   * @param modifyPoints
   * @param index
   * @param map
   * @return {Array} 标号组成的部分，比如线和线对应的点，面和面对应的点
   */var ce=function(e){function PolylinePrimitiveImpl(e){var t;return _classCallCheck(this,PolylinePrimitiveImpl),(t=_callSuper(this,PolylinePrimitiveImpl,[e])).style=null,t.type="polylinePrimitive",t}return _inherits(PolylinePrimitiveImpl,e),_createClass(PolylinePrimitiveImpl,[{key:"initStyle",value:function initStyle(){var e=null;if(this.style?e=this.style:this.options.style&&(e=this.options.style),this._options.outlineStyle){var t,i,r,n,o=e.hasOwnProperty("lineDrawType")?e.lineDrawType:X.line.lineDrawType,s=e.hasOwnProperty("strokeWidth")?e.strokeWidth:X.polygon.strokeWidth,l=e.hasOwnProperty("strokeColor")?e.strokeColor:X.polygon.strokeColor,h=e.hasOwnProperty("strokeOpacity")?e.strokeOpacity:X.polygon.strokeOpacity,u=e.hasOwnProperty("strokeDashArray")?clone$1(e.strokeDashArray):clone$1(X.polygon.strokeDashArray),p=e.hasOwnProperty("allowPick")?e.allowPick:X.polygon.allowPick,c=e.hasOwnProperty("displayMode")?e.displayMode:X.polygon.displayMode,d=e.hasOwnProperty("strokeVisible")?e.strokeVisible:X.polygon.strokeVisible,y=e.hasOwnProperty("strokeDepthTest")?e.strokeDepthTest:X.polygon.strokeDepthTest,f=e.hasOwnProperty("strokeShowType")?e.strokeShowType:X.polygon.strokeShowType;return{strokeWidth:s,strokeColor:l,strokeOpacity:h,strokeDashArray:u,strokeVisible:d,allowPick:p,displayMode:c,animations:null!==(t=e)&&void 0!==t&&t.animations?null===(i=e)||void 0===i?void 0:i.animations.slice():X.polygon.animations.slice(),customerMessage:null!==(r=e)&&void 0!==r&&r.customerMessage?clone$1(null===(n=e)||void 0===n?void 0:n.customerMessage):clone$1(X.polygon.customerMessage),lineDrawType:o,strokeDepthTest:y,strokeShowType:f}}var m,g,v,P,_,w,T=e.hasOwnProperty("lineDrawType")?e.lineDrawType:X.line.lineDrawType,k=e.hasOwnProperty("lineWidth")?e.lineWidth:X.line.lineWidth,M=e.hasOwnProperty("lineColor")?e.lineColor:X.line.lineColor,O=e.hasOwnProperty("lineOpacity")?e.lineOpacity:X.line.lineOpacity,S=e.hasOwnProperty("dashArray")?clone$1(e.dashArray):clone$1(X.line.dashArray),I=e.hasOwnProperty("allowPick")?e.allowPick:X.line.allowPick,C=e.hasOwnProperty("displayMode")?e.displayMode:X.line.displayMode,A=e.hasOwnProperty("lineVisible")?e.lineVisible:X.line.lineVisible,D=e.hasOwnProperty("textureUrl")?e.textureUrl:X.line.textureUrl,x=e.hasOwnProperty("texRepeat")?clone$1(e.texRepeat):clone$1(X.line.texRepeat),L=e.hasOwnProperty("textureDirection")?e.textureDirection:X.line.textureDirection,E=e.hasOwnProperty("textureSpeed")?e.textureSpeed:X.line.textureSpeed,R=e.hasOwnProperty("lineDepthTest")?e.lineDepthTest:X.line.lineDepthTest;return{lineWidth:k,lineColor:M,lineOpacity:O,dashArray:S,allowPick:I,displayMode:C,textureUrl:D,texRepeat:x,textureDirection:L,textureSpeed:E,textureRotation:e.hasOwnProperty("textureRotation")?e.textureRotation:X.line.textureRotation,lineVisible:A,animations:null!==(m=e)&&void 0!==m&&m.animations?null===(g=e)||void 0===g?void 0:g.animations.slice():X.line.animations.slice(),customerMessage:null!==(v=e)&&void 0!==v&&v.customerMessage?clone$1(null===(P=e)||void 0===P?void 0:P.customerMessage):clone$1(X.line.customerMessage),lineDrawType:T,lineDepthTest:R,gapDistance:null!==(_=e)&&void 0!==_&&_.gapDistance?clone$1(null===(w=e)||void 0===w?void 0:w.gapDistance):clone$1(X.line.gapDistance),lineShowType:e.hasOwnProperty("lineShowType")?e.lineShowType:X.line.lineShowType,lineTextureUrl:e.hasOwnProperty("lineTextureUrl")?e.lineTextureUrl:X.line.lineTextureUrl,lineTextureRepeat:e.hasOwnProperty("lineTextureRepeat")?clone$1(e.lineTextureRepeat):clone$1(X.line.lineTextureRepeat),lineTextureOpacity:e.hasOwnProperty("lineTextureOpacity")?e.lineTextureOpacity:X.line.lineTextureOpacity,lineTextureRotation:e.hasOwnProperty("lineTextureRotation")?e.lineTextureRotation:X.line.lineTextureRotation,lineTextureRotationCenter:e.hasOwnProperty("lineTextureRotationCenter")?clone$1(e.lineTextureRotationCenter):clone$1(X.line.lineTextureRotationCenter),lineTextureOffset:e.hasOwnProperty("lineTextureOffset")?clone$1(e.lineTextureOffset):clone$1(X.line.lineTextureOffset),lineDashColor:e.hasOwnProperty("lineDashColor")?e.lineDashColor:X.line.lineDashColor,lineDashOpacity:e.hasOwnProperty("lineDashOpacity")?e.lineDashOpacity:X.line.lineDashOpacity,lineTrailColor:e.hasOwnProperty("lineTrailColor")?e.lineTrailColor:X.line.lineTrailColor,lineTrailSpeed:e.hasOwnProperty("lineTrailSpeed")?e.lineTrailSpeed:X.line.lineTrailSpeed,lineTrailOpacity:e.hasOwnProperty("lineTrailOpacity")?e.lineTrailOpacity:X.line.lineTrailOpacity,lineODColor:e.hasOwnProperty("lineODColor")?e.lineODColor:X.line.lineODColor,lineODSpeed:e.hasOwnProperty("lineODSpeed")?e.lineODSpeed:X.line.lineODSpeed,lineODTopColor:e.hasOwnProperty("lineODTopColor")?e.lineODTopColor:X.line.lineODTopColor,lineODOpacity:e.hasOwnProperty("lineODOpacity")?e.lineODOpacity:X.line.lineODOpacity,lineFlickerColor:e.hasOwnProperty("lineFlickerColor")?e.lineFlickerColor:X.line.lineFlickerColor,lineFlickerOpacity:e.hasOwnProperty("lineFlickerOpacity")?e.lineFlickerOpacity:X.line.lineFlickerOpacity,lineFlickerSpeed:e.hasOwnProperty("lineFlickerSpeed")?e.lineFlickerSpeed:X.line.lineFlickerSpeed,lineGlowPower:e.hasOwnProperty("lineGlowPower")?e.lineGlowPower:X.line.lineGlowPower,lineGlowTaperPower:e.hasOwnProperty("lineGlowTaperPower")?e.lineGlowTaperPower:X.line.lineGlowTaperPower,lineGlowColor:e.hasOwnProperty("lineGlowColor")?e.lineGlowColor:X.line.lineGlowColor,lineGlowOpacity:e.hasOwnProperty("lineGlowOpacity")?e.lineGlowOpacity:X.line.lineGlowOpacity,lineTextureFlowBaseTextureUrl:e.hasOwnProperty("lineTextureFlowBaseTextureUrl")?e.lineTextureFlowBaseTextureUrl:X.line.lineTextureFlowBaseTextureUrl,lineTextureFlowRepeat:e.hasOwnProperty("lineTextureFlowRepeat")?clone$1(e.lineTextureFlowRepeat):clone$1(X.line.lineTextureFlowRepeat),lineTextureFlowSpeed:e.hasOwnProperty("lineTextureFlowSpeed")?e.lineTextureFlowSpeed:X.line.lineTextureFlowSpeed,lineTextureFlowOpacity:e.hasOwnProperty("lineTextureFlowOpacity")?e.lineTextureFlowOpacity:X.line.lineTextureFlowOpacity}}
/**
       * 更新数据
       *
       * @param {{cartographic: Array<Vector3>, cartesian: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
       * @param {Object}    map        minemap的实例化地图对象
       */},{key:"setData",value:function setData(e,t,i){
/**
         * 数据量不够则返回
         */
if(_superPropGet(PolylinePrimitiveImpl,"setData",this,3)([e,t,i]),e&&!(e.cartographic.length<2)){this.style=this.initStyle(),
// 判断subType是不是平行线，决定对应的参数是不是显示
"parallelLine"!==this.options.subType&&delete this.style.gapDistance,this.options.style=this.style;for(var r,n=[],o=0;o<e.cartographic.length;o++)n.push.apply(n,_toConsumableArray(e.cartographic[o]));if(r="project_to_ground"===this.style.displayMode,this.primitive)this.primitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArrayHeights(n),width:this.style.width,adaptTerrain:r,useEvennessUV:!0});else{var s,l,h,u=new minemap.Geometries.PolylineGeometry({positions:minemap.Math.Vector3.fromDegreesArrayHeights(n),width:this.style.hasOwnProperty("lineWidth")?this.style.lineWidth:this.style.strokeWidth,useEvennessUV:!0}),p=this.style.hasOwnProperty("lineDepthTest")?this.style.lineDepthTest:this.style.strokeDepthTest,c=this.style.hasOwnProperty("lineShowType")?this.style.lineShowType:this.style.strokeShowType;if("textureFlow"===c){var d=(new minemap.TextureLoader).load({map:t,texUrl:this.style.lineTextureFlowBaseTextureUrl});s=minemap.PolylineMaterial.fromType("TextureFlow",{baseColorTexture:d,
// 纹理
repeat:this.style.lineTextureFlowRepeat,speed:this.style.lineTextureFlowSpeed,
// 可选，流动速度，大于0正向，小于0反向
opacity:this.style.lineTextureFlowOpacity})}else if("glow"===c)s=minemap.PolylineMaterial.fromType("Glow",{color:this.style.lineGlowColor,
// 颜色
glowPower:this.style.lineGlowPower,
// 可选，发光强度，以总线宽的百分比表示（0 - 1.0）
taperPower:this.style.lineGlowTaperPower,
// 可选，锥形效果的强度，以总线长度的百分比表示。如果为 1.0 或更高，则不使用锥度效果。
opacity:this.style.lineGlowOpacity});else if("flicker"===c)s=minemap.PolylineMaterial.fromType("Flicker",{color:this.style.lineFlickerColor,
// 颜色
opacity:this.style.lineFlickerOpacity,
// 可选，透明度
speed:this.style.lineFlickerSpeed});else if("OD"===c)s=minemap.PolylineMaterial.fromType("OD",{color:this.style.lineODColor,
// 颜色
opacity:this.style.lineODOpacity,
// 可选，透明度
speed:this.style.lineODSpeed,topColor:this.style.lineODTopColor});else if("trail"===c)s=minemap.PolylineMaterial.fromType("Trail",{color:this.style.lineTrailColor,
// 颜色
opacity:this.style.lineTrailOpacity,
// 可选，透明度
speed:this.style.lineTrailSpeed});else if("dash"===c||"strokeDash"===c){var y,f=this.style.hasOwnProperty("dashArray")?this.style.dashArray:this.style.strokeDashArray;f&&(y=f[0]);var m=this.style.hasOwnProperty("lineDashColor")?this.style.lineDashColor:this.style.strokeColor,g=this.style.hasOwnProperty("lineDashOpacity")?this.style.lineDashOpacity:this.style.strokeOpacity;s=minemap.PolylineMaterial.fromType("Dash",{color:m,
// 颜色
opacity:g,
// 可选，透明度
dashLength:y,gapColor:new minemap.Color(0,0,0,0)})}else if("texture"===c){var v=(new minemap.TextureLoader).load({map:i._map,texUrl:this.style.lineTextureUrl});s=minemap.PolylineMaterial.fromType("Texture",{baseColorTexture:v,
// 纹理
repeat:this.style.lineTextureRepeat,
// 可选，纹理重复次数，第一个值为横向重复次数，第二个值为纵向重复次数，取值大于0
opacity:this.style.lineTextureOpacity,
// 可选，透明度
rotation:this.style.lineTextureRotation,
// 可选，旋转角度
rotationCenter:this.style.lineTextureRotationCenter,
// 可选，旋转纹理中心
offset:this.style.lineTextureOffset})}else s=minemap.PolylineMaterial.fromType("Color",{color:this.style.hasOwnProperty("lineColor")?this.style.lineColor:this.style.strokeColor,opacity:this.style.hasOwnProperty("lineOpacity")?this.style.lineOpacity:this.style.strokeOpacity});s.depthTest=p,defined(p)&&(s.pickColorDepthTest=p),defined(this.style.lineVisible)&&(l=this.style.lineVisible),defined(this.style.strokeVisible)&&(l=this.style.strokeVisible),h=r?minemap.ClassificationType.ALL:minemap.ClassificationType.IGNORECLASSIFICATION,this.primitive=new minemap.Primitive({geometry:u,material:s,allowPick:!0,properties:this.options,classificationType:h,adaptTerrain:r,show:l})}}}},{key:"render",value:function render(e){_superPropGet(PolylinePrimitiveImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.primitive&&!e.getPrimitiveById(this.primitive.id)&&e.addPrimitive(this.primitive)}
/**
       * 更新样式
       *
       * @param {style}  style   样式对象
       * @param {editor}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){if(("lineWidth"===i||"strokeWidth"===i)&&0===e[i])return void console.error("线宽不支持为0");if(this.style[i]=e[i],"lineTextureOpacity"!==i&&"lineDashOpacity"!==i&&"lineTrailOpacity"!==i&&"lineODOpacity"!==i&&"lineFlickerOpacity"!==i&&"lineGlowOpacity"!==i&&"lineTextureFlowOpacity"!==i&&"lineOpacity"!==i&&"strokeOpacity"!==i||(this.primitive._material.uniformMap.opacity=e[i]),"lineDashColor"!==i&&"lineTrailColor"!==i&&"lineODColor"!==i&&"lineFlickerColor"!==i&&"lineGlowColor"!==i&&"lineColor"!==i&&"strokeColor"!==i||(this.primitive._material.uniformMap.color=e[i]),"lineTrailSpeed"!==i&&"lineODSpeed"!==i&&"lineFlickerSpeed"!==i&&"lineTextureFlowSpeed"!==i||(this.primitive._material.uniformMap.speed=e[i]),"lineODTopColor"===i&&(this.primitive._material.uniformMap.topColor=e[i]),"lineGlowPower"===i&&(this.primitive._material.uniformMap.glowPower=e[i]),"lineGlowTaperPower"===i&&(this.primitive._material.uniformMap.taperPower=e[i]),"lineTextureFlowBaseTextureUrl"===i||"lineTextureUrl"===i){var r=(new minemap.TextureLoader).load({map:t._map,texUrl:e[i]});this.primitive._material.uniformMap.baseColorTexture=r}if("lineTextureRepeat"!==i&&"lineTextureFlowRepeat"!==i||(this.primitive._material.uniformMap.repeat=e[i]),"dashArray"!==i&&"strokeDashArray"!==i||(this.primitive._material.uniformMap.dashLength=e[i][0]),"lineTextureRotation"===i&&(this.primitive._material.uniformMap.rotation=e[i]),"lineTextureRotationCenter"===i&&(this.primitive._material.uniformMap.rotationCenter=e[i]),"lineTextureOffset"===i&&(this.primitive._material.uniformMap.offset=e[i]),"lineShowType"===i){var n;if("textureFlow"===e[i]){var o=(new minemap.TextureLoader).load({map:t._map,texUrl:this.style.lineTextureFlowBaseTextureUrl});n=minemap.PolylineMaterial.fromType("TextureFlow",{baseColorTexture:o,
// 纹理
repeat:this.style.lineTextureFlowRepeat,speed:this.style.lineTextureFlowSpeed,
// 可选，流动速度，大于0正向，小于0反向
opacity:this.style.lineTextureFlowOpacity})}else if("glow"===e[i])n=minemap.PolylineMaterial.fromType("Glow",{color:this.style.lineGlowColor,
// 颜色
glowPower:this.style.lineGlowPower,
// 可选，发光强度，以总线宽的百分比表示（0 - 1.0）
taperPower:this.style.lineGlowTaperPower,
// 可选，锥形效果的强度，以总线长度的百分比表示。如果为 1.0 或更高，则不使用锥度效果。
opacity:this.style.lineGlowOpacity});else if("flicker"===e[i])n=minemap.PolylineMaterial.fromType("Flicker",{color:this.style.lineFlickerColor,
// 颜色
opacity:this.style.lineFlickerOpacity,
// 可选，透明度
speed:this.style.lineFlickerSpeed});else if("OD"===e[i])n=minemap.PolylineMaterial.fromType("OD",{color:this.style.lineODColor,
// 颜色
opacity:this.style.lineODOpacity,
// 可选，透明度
speed:this.style.lineODSpeed,topColor:this.style.lineODTopColor});else if("trail"===e[i])n=minemap.PolylineMaterial.fromType("Trail",{color:this.style.lineTrailColor,
// 颜色
opacity:this.style.lineTrailOpacity,
// 可选，透明度
speed:this.style.lineTrailSpeed});else if("dash"===e[i]||"strokeDash"===e[i]){var s,l=this.style.hasOwnProperty("dashArray")?this.style.dashArray:this.style.strokeDashArray;l&&(s=l[0]);var h=this.style.hasOwnProperty("lineDashColor")?this.style.lineDashColor:this.style.strokeColor,u=this.style.hasOwnProperty("lineDashOpacity")?this.style.lineDashOpacity:this.style.strokeOpacity;n=minemap.PolylineMaterial.fromType("Dash",{color:h,
// 颜色
opacity:u,
// 可选，透明度
dashLength:s,gapColor:new minemap.Color(0,0,0,0)})}else if("texture"===e[i]){var p=(new minemap.TextureLoader).load({map:t._map,texUrl:this.style.lineTextureUrl});n=minemap.PolylineMaterial.fromType("Texture",{baseColorTexture:p,
// 纹理
repeat:this.style.lineTextureRepeat,
// 可选，纹理重复次数，第一个值为横向重复次数，第二个值为纵向重复次数，取值大于0
opacity:this.style.lineTextureOpacity,
// 可选，透明度
rotation:this.style.lineTextureRotation,
// 可选，旋转角度
rotationCenter:this.style.lineTextureRotationCenter,
// 可选，旋转纹理中心
offset:this.style.lineTextureOffset})}else n=(e[i],minemap.PolylineMaterial.fromType("Color",{color:this.style.hasOwnProperty("lineColor")?this.style.lineColor:this.style.strokeColor,opacity:this.style.hasOwnProperty("lineOpacity")?this.style.lineOpacity:this.style.strokeOpacity}));var c=this.style.hasOwnProperty("lineDepthTest")?this.style.lineDepthTest:this.style.strokeDepthTest;n.depthTest=c,defined(c)&&(n.pickColorDepthTest=c),this.primitive._material=n}if("strokeShowType"===i){var d;if("strokeDefaultColor"===e[i])d=minemap.PolylineMaterial.fromType("Color",{color:this.style.hasOwnProperty("lineColor")?this.style.lineColor:this.style.strokeColor,opacity:this.style.hasOwnProperty("lineOpacity")?this.style.lineOpacity:this.style.strokeOpacity});else if("strokeDash"===e[i]){var y,f=this.style.hasOwnProperty("dashArray")?this.style.dashArray:this.style.strokeDashArray;f&&(y=f[0]);var m=this.style.hasOwnProperty("lineDashColor")?this.style.lineDashColor:this.style.strokeColor,g=this.style.hasOwnProperty("lineDashOpacity")?this.style.lineDashOpacity:this.style.strokeOpacity;d=minemap.PolylineMaterial.fromType("Dash",{color:m,
// 颜色
opacity:g,
// 可选，透明度
dashLength:y,gapColor:new minemap.Color(0,0,0,0)})}else d=minemap.PolylineMaterial.fromType("Color",{color:this.style.hasOwnProperty("lineColor")?this.style.lineColor:this.style.strokeColor,opacity:this.style.hasOwnProperty("lineOpacity")?this.style.lineOpacity:this.style.strokeOpacity});var v=this.style.hasOwnProperty("lineDepthTest")?this.style.lineDepthTest:this.style.strokeDepthTest;d.depthTest=v,this.primitive._material=d}["lineVisible","strokeVisible"].indexOf(i)>-1&&(this.primitive.show=e[i]);if(["lineWidth","strokeWidth"].indexOf(i)>-1){for(var P,_=[],w=this.getData(),T=0;T<w.cartographic.length;T++)_.push.apply(_,_toConsumableArray(w.cartographic[T]));"project_to_ground"===this.style.displayMode?P=!0:(P=!1,this.primitive.classificationType=minemap.ClassificationType.IGNORECLASSIFICATION),this.primitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArrayHeights(_),width:e[i],adaptTerrain:P,useEvennessUV:!0})}if("displayMode"===i&&("project_to_ground"===e[i]?this.primitive.adaptTerrain=!0:(this.primitive.adaptTerrain=!1,this.primitive.classificationType=minemap.ClassificationType.IGNORECLASSIFICATION)),"lineDepthTest"!==i&&"strokeDepthTest"!==i||(this.primitive._material.depthTest=e[i],defined(e[i])&&(this.primitive._material.pickColorDepthTest=e[i])),"gapDistance"===i){var k=t._history.dataStore.getFeatureInstancesById(this.identificationCode.id),M=k.getData();this._options.style.gapDistance=e[i],k.setData(M,t._map,t)}}}
// 销毁
},{key:"destroy",value:function destroy(e){this.primitive&&e.getPrimitiveById(this.primitive.id)&&e.removePrimitiveById(this.primitive.id),this.uuid=null,this.style=null,this.type=null,_superPropGet(PolylinePrimitiveImpl,"destroy",this,3)([])}}])}(C);ce.features=new Set,ce.features.add(M.LINEPRIMITIVE);var de=function(e){function SpriteLayerImpl(e){var t;return _classCallCheck(this,SpriteLayerImpl),(t=_callSuper(this,SpriteLayerImpl,[e])).uuid=getUID$1(),t.style=null,t.type="spriteLayer",t}return _inherits(SpriteLayerImpl,e),_createClass(SpriteLayerImpl,[{key:"initStyle",value:function initStyle(){var e=null;this.style?e=this.style:this.options.style&&(e=this.options.style);var t=e.hasOwnProperty("lineDrawType")?e.lineDrawType:X.line.lineDrawType,i=e.hasOwnProperty("lineVisible")?e.lineVisible:X.line.lineVisible,r=e.hasOwnProperty("speed")?e.speed:X.line.speed,n=e.hasOwnProperty("segDistance")?e.segDistance:X.line.segDistance,o=e.hasOwnProperty("lineWidth")?e.lineWidth:X.line.lineWidth;return{lineColor:e.hasOwnProperty("lineColor")?e.lineColor:X.line.lineColor,lineOpacity:e.hasOwnProperty("lineOpacity")?e.lineOpacity:X.line.lineOpacity,lineWidth:o,segDistance:n,lineVisible:i,speed:r,allowPick:e.hasOwnProperty("allowPick")?e.allowPick:X.line.allowPick,animations:e.hasOwnProperty("animations")?e.animations.slice():X.line.animations.slice(),customerMessage:e.hasOwnProperty("customerMessage")?clone$1(e.customerMessage):clone$1(X.line.customerMessage),lineDrawType:t}}
/**
       * 更新数据
       *
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
       * @param {Object}    map        minemap的实例化地图对象
       */},{key:"setData",value:function setData(e,t,i){
/**
         * 数据量不够则返回
         */
if(_superPropGet(SpriteLayerImpl,"setData",this,3)([e,t,i]),e&&!(e.cartographic.length<2)){this.style=this.initStyle();var r=this.pointArrayToSpriteGeoJson(e.cartographic,this.style.segDistance,this.style.speed,this.options);if(this.layer){
// 这里是source更新，但是layer获取source进行更新
var n=t.getLayer(this.layer.id).source;
// 组成对应的更新数据结构
t.getSource(n).setData(r)}else{t.addSource("spriteSource"+this.uuid,{type:"geojson",data:r,minzoom:1,maxzoom:23});var o=this.style.lineVisible?"visible":"none";this.layer={id:"spriteLayer"+this.uuid,type:"sprite",
//图层类型为"sprite"
source:"spriteSource"+this.uuid,layout:{visibility:o},paint:{"sprite-color":this.style.lineColor,"sprite-width":this.style.lineWidth,"sprite-opacity":this.style.lineOpacity,"sprite-speed-factor":this.style.speed?this.style.speed:1},minzoom:1,maxzoom:23}}}}},{key:"render",value:function render(e){_superPropGet(SpriteLayerImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.layer&&!e.getLayer(this.layer.id)&&e.addLayer(this.layer)}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){this.style[i]=e[i];
// 判断图层的layout和paint
var r;if("lineColor"===i&&(r="sprite-color"),"lineOpacity"===i&&(r="sprite-opacity"),"lineWidth"===i&&(r="sprite-width"),"speed"===i){r="sprite-speed-factor";var n=this.getData();this.setData(n,t._map,t)}if(["lineColor","lineOpacity","lineWidth","speed"].indexOf(i)>-1&&r&&t._map.setPaintProperty(this.layer.id,r,e[i]),"segDistance"===i){var o=this.getData();this.setData(o,t._map,t)}if("lineVisible"===i){var s=e[i]?"visible":"none";t._map.setLayoutProperty(this.layer.id,"visibility",s)}}}
/**
       * @function pointArrayToSpriteGeoJson
       * @desc 生成粒子图层的geojson数据
       * @param {Array} data 数据，样例  [[116.38,49.9,3],[116.38,49.9,3]]
       * @param {Number} [segDistance=10] 每小段长度,默认值为10
       * @param {Number} [speed=1] 粒子速度，可选值为 1，2，3，4，默认为1，速度最快
       * @param {Object} [options] 标号属性和图层属性
       * @returns {geojson}
       * @example
       * var jsonData = minemap.DataFormat.pointArrayToSpriteGeoJson(route);
       */},{key:"pointArrayToSpriteGeoJson",value:function pointArrayToSpriteGeoJson(e){for(var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:10,i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,r=arguments.length>3?arguments[3]:void 0,n={type:"FeatureCollection",features:[]},o=this.calcDistance(e),s=[],l=0;l<e.length-1;l++){var h=Math.round(o[l]/t),u=e[l+1][0]-e[l][0],p=e[l+1][1]-e[l][1];if(0!==h)for(var c=0;c<=h;c++)s.push([e[l][0]+u/h*c,e[l][1]+p/h*c])}
/**
         * 组装geometry
         */for(var d=0;d<s.length-4;d++){var y={type:"Feature",geometry:{type:"LineString",coordinates:[s[d],s[d+1],s[d+2],s[d+3]]},properties:{link_seq:d,status:i}};Object.assign(y.properties,r),n.features.push(y)}return n}
/**
       * @ignore
       * @desc 计算球面距离
       * @param {Array<number>} arr
       * @return {Array<number>} 球面距离
       */},{key:"calcDistance",value:function calcDistance(e){for(var t=[],i=0;i<e.length-1;i++){var r=this.lngLat2Mercator(e[i]),n=this.lngLat2Mercator(e[i+1]),o=Math.sqrt(Math.pow(r[0]-n[0],2)+Math.pow(r[1]-n[1],2));t.push(o)}return t}
/**
       * @function lngLat2Mercator
       * @desc 经纬度转墨卡托
       * @param {LngLatLike} lngLat 经纬度坐标
       * @return {Array} 墨卡托坐标
       * @example
       * var a = [116.600292, 40.135473];
       * var me = minemap.DataFormat.lngLat2Mercator(a);
       */},{key:"lngLat2Mercator",value:function lngLat2Mercator(e){var t=[],i=20037508.34*e[0]/180,r=Math.log(Math.tan((90+e[1])*Math.PI/360))/(Math.PI/180);return r=20037508.34*r/180,t.push(i),t.push(r),t}
// 销毁
},{key:"destroy",value:function destroy(e){if(this.layer){var t=this.layer.source;e.getLayer(this.layer.id)&&e.removeLayer(this.layer.id),e.getSource(t)&&e.removeSource(t)}_superPropGet(SpriteLayerImpl,"destroy",this,3)([]),this.uuid=null,this._options=null,this.style=null,this.type=null}}])}(C);de.features=new Set,de.features.add(M.SPRITELAYER);var ye=function(e){function LineFeature(e,t){var i;return _classCallCheck(this,LineFeature),(i=_callSuper(this,LineFeature,[e])).init(e,t),i._editor=t,i._options=shallowCopy(e),i}return _inherits(LineFeature,e),_createClass(LineFeature,[{key:"init",value:function init(e,t){this.minemapImplClasses=[K,ce,de],this.minemapInstance=this.getPreferredMineMapImpl(e,t)}},{key:"displayMode",get:function get(){return this._options.displayMode}
/**
       * 获取最佳的minemap图层对象选取
       *
       * @param options
       * @return {LineLayerImpl|MineMapObjectImpl}
       */,set:function set(e){this._options.displayMode=e,this.minemapInstance=this.getPreferredMineMapImpl(this._options)}},{key:"getPreferredMineMapImpl",value:function getPreferredMineMapImpl(e,t){for(var i=propsToMineMapFeatures(e),r=0;r<this.minemapImplClasses.length;r++){if(hasSpecialFeature(i,this.minemapImplClasses[r]))return this.minemapInstance&&this.minemapInstance.constructor===this.minemapImplClasses[r]?this.minemapInstance:(this.minemapInstance.destroy(t._map),new this.minemapImplClasses[r](e,t))}return null}
/**
       * 设置数据
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}  data
       */},{key:"setData",value:function setData(e,t,i){if(!this.parent){
// 在这里判断不是组合对象中的线
var r=getFitPointsByControlPoints(this._options,e.controlPoints,t,e.modifyPoints,this.isDrawing);e.cartographic=r[0].points}_superPropGet(LineFeature,"setData",this,3)([e,t,i])}
/**
       * 获取数据
       * @return {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}
       */},{key:"getData",value:function getData(){return this.data}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){_superPropGet(LineFeature,"updateStyle",this,3)([e,t])}
/**
       * 删除事件
       *
       */},{key:"onTrash",value:function onTrash(){this.destroy(this._editor._map)}
/**
       * 销毁feature
       */},{key:"destroy",value:function destroy(e){_superPropGet(LineFeature,"destroy",this,3)([e]),this.minemapInstance=null,this.minemapImplClasses=null}}])}(D),fe=function(e){function FillLayerImpl(e){var t;return _classCallCheck(this,FillLayerImpl),(t=_callSuper(this,FillLayerImpl,[e])).uuid=getUID$1(),t.style=null,t.type="fillLayer",t}return _inherits(FillLayerImpl,e),_createClass(FillLayerImpl,[{key:"initStyle",value:function initStyle(){var e,t,i,r,n=null;this.style?n=this.style:this.options.style&&(n=this.options.style);var o=n.hasOwnProperty("fillDrawType")?n.fillDrawType:X.polygon.fillDrawType;return{fillColor:n.hasOwnProperty("fillColor")?n.fillColor:X.polygon.fillColor,fillOpacity:n.hasOwnProperty("fillOpacity")?n.fillOpacity:X.polygon.fillOpacity,fillVisible:n.hasOwnProperty("fillVisible")?n.fillVisible:X.polygon.fillVisible,allowPick:n.hasOwnProperty("allowPick")?n.allowPick:X.polygon.allowPick,displayMode:n.hasOwnProperty("displayMode")?n.displayMode:X.polygon.displayMode,animations:null!==(e=n)&&void 0!==e&&e.animations?null===(t=n)||void 0===t?void 0:t.animations.slice():X.polygon.animations.slice(),customerMessage:null!==(i=n)&&void 0!==i&&i.customerMessage?clone$1(null===(r=n)||void 0===r?void 0:r.customerMessage):clone$1(X.polygon.customerMessage),fillDrawType:o}}
/**
       * 更新数据
       *
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
       * @param {Object}    map        minemap的实例化地图对象
       */},{key:"setData",value:function setData(e,t,i){
/**
         * 数据量不够则返回
         */
if(_superPropGet(FillLayerImpl,"setData",this,3)([e,t,i]),e&&!(e.cartographic.length<2)){this.style=this.initStyle();var r=polygon([e.cartographic],this.options);// 这里克隆为了查询，获取properties的属性
if(this.layer){
// 这里是source更新，但是layer获取source进行更新
var n=t.getLayer(this.layer.id).source;
// 组成对应的更新数据结构
t.getSource(n).setData(r)}else{t.addSource("fillSource"+this.uuid,{type:"geojson",data:r,minzoom:1,maxzoom:23});var o=this.style.fillVisible?"visible":"none";this.layer={id:"fillLayer"+this.uuid,type:"fill",
//图层类型为"fill"
source:"fillSource"+this.uuid,layout:{visibility:o},paint:{"fill-color":this.style.fillColor,"fill-opacity":this.style.fillOpacity,"fill-outline-color":"transparent"},minzoom:1,maxzoom:23},"project_to_ground"===this.style.displayMode?this.layer.classificationType=minemap.ClassificationType.ALL:"surface"===this.style.displayMode?this.layer.classificationType=minemap.ClassificationType.FORCE_VECTOR_OVER_MODEL:"altitude"===this.style.displayMode&&(this.layer.classificationType=minemap.ClassificationType.NONE)}}}},{key:"render",value:function render(e){_superPropGet(FillLayerImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.layer&&!e.getLayer(this.layer.id)&&e.addLayer(this.layer)}
// 销毁
},{key:"destroy",value:function destroy(e){if(this.layer){var t=this.layer.source;e.getLayer(this.layer.id)&&e.removeLayer(this.layer.id),e.getSource(t)&&e.removeSource(t)}_superPropGet(FillLayerImpl,"destroy",this,3)([]),this.uuid=null,this.style=null,this.type=null}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){this.style[i]=e[i];
// 判断图层的layout和paint，调用对应接口，这里需要注意stroke问题，为了当前的逻辑，图层更新，如果后期优化数据更新的话，这个接口需要处理
var r,n;if("fillColor"===i&&(r="fill-color"),"fillOpacity"===i&&(r="fill-opacity"),["fillColor","fillOpacity"].indexOf(i)>-1&&r&&t._map.setPaintProperty(this.layer.id,r,e[i]),"fillVisible"===i)n=e[i]?"visible":"none",t._map.setLayoutProperty(this.layer.id,"visibility",n);
// if (objectKey === "drawExtrusionHeight" && style[objectKey]) {
//   // 需要判断true和false，false的情况下删除当前的extrusion图层，改为fill图层，且考虑边框线图层问题
//   let options = clone(selectedFeature._options);
//   options.style.drawExtrusionHeight = true;
//   let data = clone(selectedFeature.data);
//   this.deleteSelectedFeature(); // 这里可能涉及到撤销问题
//   // 编程标绘重新生成, 这里改成feature里面instance变化
//   this.changeMode(options);
//   this._featureEditor.mode._feature.setData(data, this._map);
//   // 修改编辑状态
//   this._featureEditor.onEnd();
//   // 渲染
//   this._featureRenderer.render();
//   // 选中
//   this.selectFeature(options.identificationCode);
// }
if("displayMode"===i){
// 保留layer对应的设置，移除layer。重新设置layer对象，重新添加
var o=shallowCopy(this.layer);
// 重新将style的演示赋值到layer上
o.paint={"fill-color":this.style.fillColor,"fill-opacity":this.style.fillOpacity,"fill-outline-color":"transparent"},o.layout={visibility:this.style.fillVisible?"visible":"none"},t._map.removeLayer(this.layer.id),this.layer=null,
//根据不同的类型，设置对应layer的classificationType
"project_to_ground"===e[i]?o.classificationType=minemap.ClassificationType.ALL:"surface"===e[i]?o.classificationType=minemap.ClassificationType.FORCE_VECTOR_OVER_MODEL:"altitude"===e[i]&&(o.classificationType=minemap.ClassificationType.NONE),
// 渲染
this.layer=o,t._featureRenderer.render()}}}}])}(C);fe.features=new Set,fe.features.add(M.FILLLAYER);
/**
   *
   * extrusionLayer类
   * @property   {minemap.Map}      map     minemap的实例化对象
   * @property   {editor}           editor  最外层的编辑对象
   * @property   {history}          history  操作历史存储对象
   */
var me=function(e){function ExtrusionLayerImpl(e){var t;return _classCallCheck(this,ExtrusionLayerImpl),(t=_callSuper(this,ExtrusionLayerImpl,[e])).uuid=getUID$1(),t.style=null,t.type="extrusionLayer",t}return _inherits(ExtrusionLayerImpl,e),_createClass(ExtrusionLayerImpl,[{key:"initStyle",value:function initStyle(){var e,t,i,r,n=null;this.style?n=this.style:this.options.style&&(n=this.options.style);var o=n.hasOwnProperty("fillDrawType")?n.fillDrawType:X.polygon.fillDrawType,s=n.hasOwnProperty("fillColor")?n.fillColor:X.polygon.fillColor,l=n.hasOwnProperty("fillOpacity")?n.fillOpacity:X.polygon.fillOpacity,h=n.hasOwnProperty("fillVisible")?n.fillVisible:X.polygon.fillVisible,u=n.hasOwnProperty("allowPick")?n.allowPick:X.polygon.allowPick,p=n.hasOwnProperty("extrusionBase")?n.extrusionBase:X.polygon.extrusionBase,c=n.hasOwnProperty("extrusionHeight")?n.extrusionHeight:X.polygon.extrusionHeight,d=null!==(e=n)&&void 0!==e&&e.customerMessage?clone$1(null===(t=n)||void 0===t?void 0:t.customerMessage):clone$1(X.polygon.customerMessage);return{fillColor:s,fillOpacity:l,fillVisible:h,allowPick:u,extrusionBase:p,extrusionHeight:c,animations:null!==(i=n)&&void 0!==i&&i.animations?null===(r=n)||void 0===r?void 0:r.animations.slice():X.polygon.animations.slice(),customerMessage:d,fillDrawType:o}}
/**
       * 更新数据
       *
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
       * @param {Object}    map        minemap的实例化地图对象
       */},{key:"setData",value:function setData(e,t,i){
/**
         * 数据量不够则返回
         */
if(_superPropGet(ExtrusionLayerImpl,"setData",this,3)([e,t,i]),e&&!(e.cartographic.length<2)){this.style=this.initStyle();var r=polygon([e.cartographic],this.options);// 这里克隆是为了查询，获取properties的属性
if(this.layer){
// 这里是source更新，但是layer获取source进行更新
var n=t.getLayer(this.layer.id).source;
// 组成对应的更新数据结构
t.getSource(n).setData(r)}else{t.addSource("extrusionSource"+this.uuid,{type:"geojson",data:r,minzoom:1,maxzoom:23});var o=this.style.fillVisible?"visible":"none";this.layer={id:"extrusionLayer"+this.uuid,type:"extrusion",
//图层类型为"extrusion"
source:"extrusionSource"+this.uuid,layout:{visibility:o},paint:{"extrusion-color":this.style.fillColor,"extrusion-opacity":this.style.fillOpacity,"extrusion-height":this.style.extrusionHeight,"extrusion-base":this.style.extrusionBase},minzoom:1,maxzoom:23,enableQuery:!0}}}}},{key:"render",value:function render(e){_superPropGet(ExtrusionLayerImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.layer&&!e.getLayer(this.layer.id)&&e.addLayer(this.layer)}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){this.style[i]=e[i];
// 判断图层的layout和paint
var r,n;if("fillColor"===i&&(r="extrusion-color"),"fillOpacity"===i&&(r="extrusion-opacity"),"extrusionBase"===i&&(r="extrusion-base"),"extrusionHeight"===i&&(r="extrusion-height"),["fillColor","fillOpacity","extrusionBase","extrusionHeight"].indexOf(i)>-1&&r&&t._map.setPaintProperty(this.layer.id,r,e[i]),"fillVisible"===i)n=e[i]?"visible":"none",extrusionLayerLayout.indexOf(i)>-1&&t._map.setLayoutProperty(this.layer.id,"visibility",n);
// if (objectKey === "drawExtrusionHeight" && !style[objectKey]) {
//   // 需要判断true和false，false的情况下删除当前的extrusion图层，改为fill图层，且考虑边框线图层问题
//   let options = clone(selectedFeature._options);
//   options.style.drawExtrusionHeight = false;
//   let data = clone(selectedFeature.data);
//   // this.deleteSelectedFeature(); // 这里可能涉及到撤销问题
//   // 编程标绘重新生成
//   this._featureEditor.mode._feature = createFeature(options);
//   // this.changeMode(options);
//   this._featureEditor.mode._feature.setData(data, this._map);
//   // 修改编辑状态
//   this._featureEditor.onEnd();
//   // 渲染
//   this._featureRenderer.render();
//   // 选中
//   this.selectFeature(options.identificationCode);
// }
}}
// 销毁
},{key:"destroy",value:function destroy(e){if(this.layer){var t=this.layer.source;e.getLayer(this.layer.id)&&e.removeLayer(this.layer.id),e.getSource(t)&&e.removeSource(t)}_superPropGet(ExtrusionLayerImpl,"destroy",this,3)([]),this.uuid=null,this.style=null,this.type=null}}])}(C);me.features=new Set,me.features.add(M.EXTRUSIONLAYER);var ge=function(e){function PolygonPrimitiveImpl(e){var t;return _classCallCheck(this,PolygonPrimitiveImpl),(t=_callSuper(this,PolygonPrimitiveImpl,[e])).style=null,t.type="polygonPrimitive",t}return _inherits(PolygonPrimitiveImpl,e),_createClass(PolygonPrimitiveImpl,[{key:"initStyle",value:function initStyle(){var e,t,i,r,n=null;this.style?n=this.style:this.options.style&&(n=this.options.style);var o=n.hasOwnProperty("fillDrawType")?n.fillDrawType:X.polygon.fillDrawType,s=n.hasOwnProperty("fillColor")?n.fillColor:X.polygon.fillColor,l=n.hasOwnProperty("fillOpacity")?n.fillOpacity:X.polygon.fillOpacity,h=n.hasOwnProperty("fillVisible")?n.fillVisible:X.polygon.fillVisible,u=n.hasOwnProperty("allowPick")?n.allowPick:X.polygon.allowPick,p=n.hasOwnProperty("displayMode")?n.displayMode:X.polygon.displayMode,c=n.hasOwnProperty("fillDepthTest")?n.fillDepthTest:X.polygon.fillDepthTest,d=n.hasOwnProperty("extrudedHeight")?n.extrudedHeight:X.polygon.extrudedHeight,y=null!==(e=n)&&void 0!==e&&e.animations?null===(t=n)||void 0===t?void 0:t.animations.slice():X.polygon.animations.slice(),f=null!==(i=n)&&void 0!==i&&i.customerMessage?clone$1(null===(r=n)||void 0===r?void 0:r.customerMessage):clone$1(X.polygon.customerMessage),m=n.hasOwnProperty("fillShowType")?n.fillShowType:X.polygon.fillShowType,g=n.hasOwnProperty("fillTextureUrl")?n.fillTextureUrl:X.polygon.fillTextureUrl,v=n.hasOwnProperty("radarScanSpeed")?n.radarScanSpeed:X.polygon.radarScanSpeed,P=n.hasOwnProperty("radarScanColor")?n.radarScanColor:X.polygon.radarScanColor,_=n.hasOwnProperty("radarScanOpacity")?n.radarScanOpacity:X.polygon.radarScanOpacity,w=n.hasOwnProperty("diffusingRingSpeed")?n.diffusingRingSpeed:X.polygon.diffusingRingSpeed,T=n.hasOwnProperty("diffusingRingColor")?n.diffusingRingColor:X.polygon.diffusingRingColor;
// 拉高和纹理暂时没想好放这个基类
// const textureUrl= this.style?.textureUrl ? this.style?.textureUrl : DEFAULT_STYLE.polygon.textureUrl;
// const texRepeat = this.style?.texRepeat ? this.style?.texRepeat : DEFAULT_STYLE.polygon.texRepeat;
// const textureDirection = this.style?.textureDirection ? this.style?.textureDirection : DEFAULT_STYLE.polygon.textureDirection;
// const textureSpeed = this.style?.textureSpeed ? this.style?.textureSpeed : DEFAULT_STYLE.polygon.textureSpeed;
// const textureRotation = this.style?.textureRotation ? this.style?.textureRotation : DEFAULT_STYLE.polygon.textureRotation;
return{fillColor:s,fillOpacity:l,fillVisible:h,allowPick:u,displayMode:p,animations:y,customerMessage:f,extrudedHeight:d,fillDrawType:o,fillDepthTest:c,fillShowType:m,fillTextureUrl:g,radarScanSpeed:v,radarScanColor:P,radarScanOpacity:_,diffusingRingSpeed:w,diffusingRingOpacity:n.hasOwnProperty("diffusingRingOpacity")?n.diffusingRingOpacity:X.polygon.diffusingRingOpacity,diffusingRingColor:T}}
/**
       * 更新数据
       *
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
       * @param {Object}    map        minemap的实例化地图对象
       */},{key:"setData",value:function setData(e,t,i){
/**
         * 数据量不够则返回
         */
if(_superPropGet(PolygonPrimitiveImpl,"setData",this,3)([e,t,i]),e&&!(e.cartographic.length<2)){this.style=this.initStyle();for(var r,n=[],o=0,s=0,l=0;l<e.cartographic.length;l++)n.push.apply(n,_toConsumableArray(e.cartographic[l])),o=Math.min(o,e.cartographic[l][2]),s=Math.max(s,e.cartographic[l][2]);
// 将经纬度数据转换成笛卡尔数据
if(r="project_to_ground"===this.style.displayMode,this.primitive)void 0!==this.style.extrudedHeight&&null!==this.style.extrudedHeight?this.primitive._geometry.setData({polygonHierarchy:{positions:minemap.Math.Vector3.fromDegreesArrayHeights(n)},perPositionHeight:!0,adaptTerrain:r,extrudedHeight:this.style.extrudedHeight+s}):this.primitive._geometry.setData({polygonHierarchy:{positions:minemap.Math.Vector3.fromDegreesArrayHeights(n)},perPositionHeight:!0,adaptTerrain:r});else{
//TODO 看下polygonGeometry的整体高度height参数，是不是需要实现
var h,u,p;if(h=void 0!==this.style.extrudedHeight&&null!==this.style.extrudedHeight?new minemap.Geometries.PolygonGeometry({polygonHierarchy:{positions:minemap.Math.Vector3.fromDegreesArrayHeights(n)},perPositionHeight:!0,
// 这里需要知道外面的判断逻辑，是不是用其他属性，有整体高度，还是不用单点的高度值?
extrudedHeight:this.style.extrudedHeight+s}):new minemap.Geometries.PolygonGeometry({polygonHierarchy:{positions:minemap.Math.Vector3.fromDegreesArrayHeights(n)},perPositionHeight:!0}),"radarScan"===this.style.fillShowType)u=minemap.StandardMaterial.fromType("RadarScan",{color:this.style.radarScanColor,opacity:this.style.radarScanOpacity,depthTest:this.style.fillDepthTest,speed:this.style.radarScanSpeed,doubleSided:!0});else if("diffusingRing"===this.style.fillShowType)u=minemap.StandardMaterial.fromType("DiffusingRing",{color:this.style.diffusingRingColor,opacity:this.style.diffusingRingOpacity,depthTest:this.style.fillDepthTest,speed:this.style.diffusingRingSpeed,doubleSided:!0});else if("polygonTexture"===this.style.fillShowType){var c=(new minemap.TextureLoader).load({map:t,texUrl:this.style.fillTextureUrl});u=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:c,opacity:this.style.fillOpacity,depthTest:this.style.fillDepthTest,doubleSided:!0})}else"fillDefaultColor"===this.style.fillShowType&&(u=minemap.StandardMaterial.fromType("Color",{color:this.style.fillColor,opacity:this.style.fillOpacity,depthTest:this.style.fillDepthTest,doubleSided:!0}));defined(this.style.fillDepthTest)&&(u.pickColorDepthTest=this.style.fillDepthTest),p=r?minemap.ClassificationType.ALL:minemap.ClassificationType.IGNORECLASSIFICATION,this.primitive=new minemap.Primitive({geometry:h,material:u,allowPick:!0,properties:this.options,classificationType:p,adaptTerrain:r,show:this.style.fillVisible})}}}},{key:"render",value:function render(e){_superPropGet(PolygonPrimitiveImpl,"render",this,3)([e]),
//添加到地图
this.addedToMap||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.primitive&&!e.getPrimitiveById(this.primitive.id)&&e.addPrimitive(this.primitive)}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){if(this.style[i]=e[i],"fillColor"===i&&this.primitive._material.updateProperty({color:e[i]}),"fillOpacity"===i&&this.primitive._material.updateProperty({opacity:e[i]}),"fillTextureUrl"===i){var r=(new minemap.TextureLoader).load({map:t._map,texUrl:e[i]});this.primitive._material.updateProperty({baseColorTexture:r})}var n;if("fillShowType"===i||"radarScanSpeed"===i||"diffusingRingSpeed"===i||"radarScanOpacity"===i||"radarScanColor"===i||"diffusingRingColor"===i||"diffusingRingOpacity"===i){if("radarScan"===this.style.fillShowType)n=minemap.StandardMaterial.fromType("RadarScan",{color:this.style.radarScanColor,opacity:this.style.radarScanOpacity,depthTest:this.style.fillDepthTest,speed:this.style.radarScanSpeed,doubleSided:!0});else if("diffusingRing"===this.style.fillShowType)n=minemap.StandardMaterial.fromType("DiffusingRing",{color:this.style.diffusingRingColor,opacity:this.style.diffusingRingOpacity,depthTest:this.style.fillDepthTest,speed:this.style.diffusingRingSpeed,doubleSided:!0});else if("polygonTexture"===this.style.fillShowType){var o=(new minemap.TextureLoader).load({map:t._map,texUrl:this.style.fillTextureUrl});n=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:o,opacity:this.style.fillOpacity,depthTest:this.style.fillDepthTest,doubleSided:!0})}else"fillDefaultColor"===this.style.fillShowType&&(n=minemap.StandardMaterial.fromType("Color",{color:this.style.fillColor,opacity:this.style.fillOpacity,depthTest:this.style.fillDepthTest,doubleSided:!0}));this.primitive._material=n}if("fillVisible"===i&&(this.primitive.show=e[i]),"extrudedHeight"===i){for(var s,l=[],h=0,u=0,p=this.getData(),c=0;c<p.cartographic.length;c++)l.push.apply(l,_toConsumableArray(p.cartographic[c])),h=Math.min(h,p.cartographic[c][2]),u=Math.max(u,p.cartographic[c][2]);s="project_to_ground"===this.style.displayMode,void 0!==this.style.extrudedHeight||null!==this.style.extrudedHeight?this.primitive._geometry.setData({polygonHierarchy:{positions:minemap.Math.Vector3.fromDegreesArrayHeights(l)},adaptTerrain:s,perPositionHeight:!0,extrudedHeight:this.style.extrudedHeight+u}):this.primitive._geometry.setData({polygonHierarchy:{positions:minemap.Math.Vector3.fromDegreesArrayHeights(l)},adaptTerrain:s,perPositionHeight:!0})}"displayMode"===i&&("project_to_ground"===e[i]?this.primitive.adaptTerrain=!0:(this.primitive.adaptTerrain=!1,this.primitive.classificationType=minemap.ClassificationType.IGNORECLASSIFICATION)),"fillDepthTest"===i&&(this.primitive._material.depthTest=e[i],defined(e[i])&&(this.primitive._material.pickColorDepthTest=e[i]))}}
// 销毁
},{key:"destroy",value:function destroy(e){this.primitive&&e.getPrimitiveById(this.primitive.id)&&e.removePrimitiveById(this.primitive.id),this.uuid=null,this.style=null,this.type=null,_superPropGet(PolygonPrimitiveImpl,"destroy",this,3)([])}}])}(C);ge.features=new Set,ge.features.add(M.POLYGONPRIMITIVE);var ve=function(e){function PolygonFeature(e,t){var i;return _classCallCheck(this,PolygonFeature),(i=_callSuper(this,PolygonFeature,[e]))._editor=t,i.init(e,t),i}return _inherits(PolygonFeature,e),_createClass(PolygonFeature,[{key:"init",value:function init(e,t){this.minemapImplClasses=[fe,me,ge],this.minemapInstance=this.getPreferredMineMapImpl(e,t)}},{key:"displayMode",get:function get(){return this._options.displayMode}
/**
       * 获取最佳的minemap图层对象选取
       *
       * @param options
       * @return {FillLayerImpl|MineMapObjectImpl}
       */,set:function set(e){this._options.displayMode=e,this.minemapInstance=this.getPreferredMineMapImpl(this._options)}},{key:"getPreferredMineMapImpl",value:function getPreferredMineMapImpl(e,t){for(var i=propsToMineMapFeatures(e),r=0;r<this.minemapImplClasses.length;r++){if(hasSpecialFeature(i,this.minemapImplClasses[r]))return this.minemapInstance&&this.minemapInstance.constructor===this.minemapImplClasses[r]?this.minemapInstance:(this.minemapInstance.destroy(t._map),new this.minemapImplClasses[r](e,t))}return null}
/**
       * 设置数据
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}  data
       */},{key:"setData",value:function setData(e,t,i){if(this.parent)
// 组合对面计算好的数据直接传入数据
_superPropGet(PolygonFeature,"setData",this,3)([e,t,i]);else for(
// 单独的面，没有边框线
var r=getFitPointsByControlPoints(this._options,e.controlPoints,t,e.modifyPoints,this.isDrawing),n=0;n<r.length;n++)"polygon"===r[n].type&&(e.cartographic=r[n].points,_superPropGet(PolygonFeature,"setData",this,3)([e,t,i]))}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){_superPropGet(PolygonFeature,"updateStyle",this,3)([e,t])}
/**
       * 删除事件
       */},{key:"onTrash",value:function onTrash(){this.destroy(this._editor._map)}
/**
       * 销毁feature
       */},{key:"destroy",value:function destroy(e){_superPropGet(PolygonFeature,"destroy",this,3)([e]),this.minemapInstance=null,this.minemapImplClasses=null}}])}(D),Pe=function(e){function WallPrimitiveImpl(e){var t;return _classCallCheck(this,WallPrimitiveImpl),(t=_callSuper(this,WallPrimitiveImpl,[e])).style=null,t.type="wallPrimitive",t}
/**
     * 更新数据
     *
     * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data    传入的点位数据
     * @param {Object}    map        minemap的实例化地图对象
     */return _inherits(WallPrimitiveImpl,e),_createClass(WallPrimitiveImpl,[{key:"setData",value:function setData(e,t,i,r){
/**
         * 数据量不够则返回
         */
if(_superPropGet(WallPrimitiveImpl,"setData",this,3)([e,t,i,r]),e&&!(e.cartographic.length<2)){var n,o=[],s=[],l=[];
// 在绘制结束和贴地情况下，进行请求数据，减少鼠标移动过程中的请求
if(this.style=this.initStyle(),this.style.closedWall&&
// 判断开始和结束是不是相等，不相等，将最后一个强制修改相等
e.cartographic.push(e.cartographic[0]),"project_to_ground"===this.style.displayMode&&r){
// 判断是不是贴地，是贴地的情形，对数据进行切分处理
if(i.demUrlArray.length>0||i.tile3DUrlArray.length>0){for(var h=e.cartographic.slice(),u=[],p=0;p<h.length;p++)u.push(h[p][0]),u.push(h[p][1]);for(var c=minemap.Math.Vector3.fromDegreesArray(u),d=minemap.Transforms.generateArc({positions:c,minDistance:1,height:0}),y=[],f=0
// 这里根据总长度，动态计算需要1000个点(或是2000个点)，计算间隔
;f<d.length;f++)y.push(d[f][0],d[f][1]);
// 需要将笛卡尔左边转化成地理坐标
getHeightAndUpdateControlPoints(setRequestParams({demUrlArray:i.demUrlArray,tile3DUrlArray:i.tile3DUrlArray,queryHeightUrl:i.queryHeightUrl,positions:y,token:i.token}),{editor:i,plotFeature:this,callback:this.updateRequestData,heightOffset:i.heightOffset,noRedraw:!0,positions:y})}}else{n=e.cartographic.slice();for(var m=0;m<n.length;m++)o.push(n[m][0],n[m][1]),this.style.bottomAlign?(l.push(this.style.height),s.push(0)):(s.push(n[m][2]),l.push(n[m][2]+this.style.height));if(this.primitive)this.primitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArray(o),maximumHeights:l,minimumHeights:s,useEvennessUV:!0});else{var g,v=new minemap.Geometries.FenceGeometry({positions:minemap.Math.Vector3.fromDegreesArray(o),maximumHeights:l,minimumHeights:s,useEvennessUV:!0});if("wallDefaultColor"===this.style.wallShowType)g=minemap.StandardMaterial.fromType("Color",{color:this.style.fillColor,doubleSided:!0,opacity:this.style.fillOpacity,depthTest:this.style.fillDepthTest});else if("wallTexture"===this.style.wallShowType){var P=(new minemap.TextureLoader).load({map:t,texUrl:this.style.wallTextureUrl,flipY:!0});g=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:P,opacity:this.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:this.style.fillDepthTest})}else if("wallTextureFlow"===this.style.wallShowType){var _=(new minemap.TextureLoader).load({map:t,texUrl:this.style.wallTextureFlowUrl,flipY:!0});(g=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:_,opacity:this.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:this.style.fillDepthTest})).flowTexture({speed:this.style.textureSpeed,
// 速度,取值范围：1-10
direction:this.style.textureDirection,
// 纹理流动方向，取值：left,right,up,down,
rotation:this.style.textureRotation,
// 纹理旋转角度，取值范围：0-360
texRepeat:this.style.texRepeat})}else if("wallText"===this.style.wallShowType){var w=createBillboardTextureByAttribute({text:this.style.wallText,color:this.style.wallTextFontColor,fontSize:this.style.wallTextFontSize,fontStyle:this.style.wallTextFontStyle,fontFamily:this.style.wallTextFontFamily,fontWeight:this.style.wallTextFontWeight}),T=new minemap.Texture({context:t.painter.context,image:w.canvas,flipY:!0,pixelFormat:minemap.WebGLConstants.RGBA});g=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:T,opacity:this.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:this.style.fillDepthTest})}this.primitive=new minemap.Primitive({geometry:v,material:g,allowPick:this.style.allowPick,properties:this.options,classificationType:minemap.ClassificationType.IGNORECLASSIFICATION,show:this.style.fillVisible})}if(this.outlinePrimitive)this.outlinePrimitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArray(o),maximumHeights:l,minimumHeights:s});else{
//边框线的图元
var k=new minemap.Geometries.WallOutlineGeometry({positions:minemap.Math.Vector3.fromDegreesArray(o),maximumHeights:l,minimumHeights:s});this.outlinePrimitive=new minemap.Primitive({geometry:k,material:minemap.StandardMaterial.fromType("Color",{color:this.style.strokeColor,opacity:this.style.strokeOpacity,depthTest:this.style.fillDepthTest}),allowPick:!0,properties:this.options,show:this.style.strokeVisible})}}}}},{key:"initStyle",value:function initStyle(){var e,t,i=null;this.style?i=this.style:this.options.style&&(i=this.options.style);var r=i.hasOwnProperty("height")?i.height:X.wall.height,n=i.hasOwnProperty("fillColor")?i.fillColor:X.wall.fillColor,o=i.hasOwnProperty("fillOpacity")?i.fillOpacity:X.wall.fillOpacity,s=i.hasOwnProperty("fillVisible")?i.fillVisible:X.wall.fillVisible,l=i.hasOwnProperty("strokeColor")?i.strokeColor:X.wall.strokeColor,h=i.hasOwnProperty("strokeOpacity")?i.strokeOpacity:X.wall.strokeOpacity,u=i.hasOwnProperty("strokeVisible")?i.strokeVisible:X.wall.strokeVisible,p=i.hasOwnProperty("bottomAlign")?i.bottomAlign:X.wall.bottomAlign,c=i.hasOwnProperty("allowPick")?i.allowPick:X.wall.allowPick,d=i.hasOwnProperty("strokeDepthTest")?i.strokeDepthTest:X.wall.strokeDepthTest,y=i.hasOwnProperty("fillDepthTest")?i.fillDepthTest:X.wall.fillDepthTest,f=i.hasOwnProperty("wallTextureUrl")?i.wallTextureUrl:X.wall.wallTextureUrl,m=i.hasOwnProperty("wallTextureFlowUrl")?i.wallTextureFlowUrl:X.wall.wallTextureFlowUrl,g=i.hasOwnProperty("texRepeat")?i.texRepeat:clone$1(X.wall.texRepeat),v=i.hasOwnProperty("textureDirection")?i.textureDirection:X.wall.textureDirection,P=i.hasOwnProperty("textureSpeed")?i.textureSpeed:X.wall.textureSpeed,_=i.hasOwnProperty("textureRotation")?i.textureRotation:X.wall.textureRotation,w=i.hasOwnProperty("wallText")?i.wallText:X.wall.wallText,T=i.hasOwnProperty("wallTextFontSize")?i.wallTextFontSize:X.wall.wallTextFontSize,k=i.hasOwnProperty("wallTextFontWeight")?i.wallTextFontWeight:X.wall.wallTextFontWeight,M=i.hasOwnProperty("wallTextFontStyle")?i.wallTextFontStyle:X.wall.wallTextFontStyle,O=i.hasOwnProperty("wallTextFontFamily")?i.wallTextFontFamily:X.wall.wallTextFontFamily,S=i.hasOwnProperty("wallTextFontColor")?i.wallTextFontColor:X.wall.wallTextFontColor,I=i.hasOwnProperty("displayMode")?i.displayMode:X.wall.displayMode;return{height:r,fillColor:n,fillOpacity:o,fillVisible:s,strokeColor:l,strokeOpacity:h,strokeVisible:u,bottomAlign:p,allowPick:c,texRepeat:g,textureDirection:v,textureSpeed:P,textureRotation:_,wallTextureUrl:f,wallTextureFlowUrl:m,customerMessage:null!==(e=i)&&void 0!==e&&e.customerMessage?clone$1(i.customerMessage):clone$1(X.wall.customerMessage),animations:null!==(t=i)&&void 0!==t&&t.animations?clone$1(i.animations):clone$1(X.wall.animations),wallText:w,wallTextFontSize:T,wallTextFontColor:S,fillDepthTest:y,strokeDepthTest:d,wallShowType:i.hasOwnProperty("wallShowType")?i.wallShowType:X.wall.wallShowType,wallTextFontWeight:k,wallTextFontStyle:M,wallTextFontFamily:O,displayMode:I,closedWall:i.hasOwnProperty("closedWall")?i.closedWall:X.wall.closedWall}}},{key:"render",value:function render(e){_superPropGet(WallPrimitiveImpl,"render",this,3)([e]),
//添加到地图
this.added||this.addTo(e)}},{key:"addTo",value:function addTo(e){this.primitive&&!e.getPrimitiveById(this.primitive.id)&&e.addPrimitive(this.primitive),this.outlinePrimitive&&!e.getPrimitiveById(this.outlinePrimitive.id)&&e.addPrimitive(this.outlinePrimitive)}
/**
       * 更新样式
       *
       * @param {style}  style   样式对象
       * @param {editor}  editor 实例化插件对象
       */},{key:"updateStyle",value:function updateStyle(e,t){var i=Object.keys(e)[0];if(this.style.hasOwnProperty(i)&&this.style[i]!==e[i]){if(
// 这里特殊，因为wallPrimitive使用了outlinePrimitive，不是生成polylinePrimitive做的边框
this.style[i]=e[i],"project_to_ground"===e[i]){var r=t._history.dataStore.getFeatureInstancesById(this.identificationCode.id),n=r.getData();r.setData(n,t._map,t,!0)}else if("altitude"===e[i]){var o=t._history.dataStore.getFeatureInstancesById(this.identificationCode.id),s=o.getData();o.setData(s,t._map,t)}var l;if("wallDefaultColor"===this.style.wallShowType)l=minemap.StandardMaterial.fromType("Color",{color:this.style.fillColor,doubleSided:!0,opacity:this.style.fillOpacity,depthTest:this.style.fillDepthTest}),this.primitive._material=l;else if("wallTexture"===this.style.wallShowType){var h=(new minemap.TextureLoader).load({map:t._map,texUrl:this.style.wallTextureUrl,flipY:!0});l=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:h,opacity:this.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:this.style.fillDepthTest}),this.primitive._material=l}else if("wallTextureFlow"===this.style.wallShowType){var u=(new minemap.TextureLoader).load({map:t._map,texUrl:this.style.wallTextureFlowUrl,flipY:!0});(l=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:u,opacity:this.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:this.style.fillDepthTest})).flowTexture({speed:this.style.textureSpeed,
// 速度,取值范围：1-10
direction:this.style.textureDirection,
// 纹理流动方向，取值：left,right,up,down,
rotation:this.style.textureRotation,
// 纹理旋转角度，取值范围：0-360
texRepeat:this.style.texRepeat}),this.primitive._material=l}else if("wallText"===this.style.wallShowType){var p=createBillboardTextureByAttribute({text:this.style.wallText,color:this.style.wallTextFontColor,fontSize:this.style.wallTextFontSize,fontStyle:this.style.wallTextFontStyle,fontFamily:this.style.wallTextFontFamily,fontWeight:this.style.wallTextFontWeight}),c=new minemap.Texture({context:t._map.painter.context,image:p.canvas,flipY:!0,pixelFormat:minemap.WebGLConstants.RGBA});l=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:c,opacity:this.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:this.style.fillDepthTest}),this.primitive._material=l}if("strokeVisible"===i)
// 更新边框线显隐
this.outlinePrimitive.show=e[i];else if("fillVisible"===i)
// 更新填充显隐
this.primitive.show=e[i];else if("strokeColor"===i||"strokeOpacity"===i)
// 更新边框的颜色和透明度
this.outlinePrimitive._material.updateProperty({color:this.style.strokeColor,opacity:this.style.strokeOpacity});else if("height"===i){for(
// 更新高度
var d=[],y=[],f=[],m=this.getData().cartographic.slice(),g=0;g<m.length;g++)d.push(m[g][0],m[g][1]),this.style.bottomAlign?(f.push(this.style.height),y.push(0)):(y.push(m[g][2]),f.push(m[g][2]+this.style.height));this.primitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArray(d),maximumHeights:f,minimumHeights:y,useEvennessUV:!0}),this.outlinePrimitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArray(d),maximumHeights:f,minimumHeights:y})}else"strokeDepthTest"===i&&(
// 更新深度测试
this.outlinePrimitive._material.depthTest=e[i]);if("closedWall"===i){var v=this.getData();e[i]?v.controlPoints.push(v.controlPoints[0]):v.controlPoints.pop(),this.setData(v,t._map,t,!0)}}}
// 更新请求后的数据
},{key:"updateRequestData",value:function updateRequestData(e){for(var t=e.positions,i=e.plotFeature,r=[],n=e.heightArray,o=0;o<e.heightArray.length;o++)r.push(e.heightArray[o]+i.style.height);if(i.primitive)i.primitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArray(t),maximumHeights:r,minimumHeights:n,useEvennessUV:!0});else{var s,l=new minemap.Geometries.FenceGeometry({positions:minemap.Math.Vector3.fromDegreesArray(t),maximumHeights:r,minimumHeights:n,useEvennessUV:!0});if("wallDefaultColor"===i.style.wallShowType)s=minemap.StandardMaterial.fromType("Color",{color:i.style.fillColor,doubleSided:!0,opacity:i.style.fillOpacity,depthTest:i.style.fillDepthTest});else if("wallTexture"===i.style.wallShowType){var h=(new minemap.TextureLoader).load({map:map,texUrl:i.style.wallTextureUrl,flipY:!0});s=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:h,opacity:i.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:i.style.fillDepthTest})}else if("wallTextureFlow"===i.style.wallShowType){var u=(new minemap.TextureLoader).load({map:map,texUrl:i.style.wallTextureFlowUrl,flipY:!0});(s=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:u,opacity:i.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:i.style.fillDepthTest})).flowTexture({speed:i.style.textureSpeed,
// 速度,取值范围：1-10
direction:i.style.textureDirection,
// 纹理流动方向，取值：left,right,up,down,
rotation:i.style.textureRotation,
// 纹理旋转角度，取值范围：0-360
texRepeat:i.style.texRepeat})}else if("wallText"===i.style.wallShowType){var p=createBillboardTextureByAttribute({text:i.style.wallText,color:i.style.wallTextFontColor,fontSize:i.style.wallTextFontSize,fontStyle:i.style.wallTextFontStyle,fontFamily:i.style.wallTextFontFamily,fontWeight:i.style.wallTextFontWeight}),c=new minemap.Texture({context:map.painter.context,image:p.canvas,flipY:!0,pixelFormat:minemap.WebGLConstants.RGBA});s=minemap.StandardMaterial.fromType("Texture",{baseColorTexture:c,opacity:i.style.fillOpacity,lightingModel:minemap.LightingModelType.NONE,doubleSided:!0,depthTest:i.style.fillDepthTest})}i.primitive=new minemap.Primitive({geometry:l,material:s,allowPick:i.style.allowPick,properties:i.options,classificationType:minemap.ClassificationType.IGNORECLASSIFICATION,show:i.style.fillVisible})}if(i.outlinePrimitive)i.outlinePrimitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArray(t),maximumHeights:r,minimumHeights:n});else{
//边框线的图元
var d=new minemap.Geometries.WallOutlineGeometry({positions:minemap.Math.Vector3.fromDegreesArray(t),maximumHeights:r,minimumHeights:n});i.outlinePrimitive=new minemap.Primitive({geometry:d,material:minemap.StandardMaterial.fromType("Color",{color:i.style.strokeColor,opacity:i.style.strokeOpacity,depthTest:i.style.fillDepthTest}),allowPick:!0,properties:i.options,show:i.style.strokeVisible})}
// 撤销上一步或是重复上一步操作，需要进行在异步之后，添加到地图上
e.editor._featureRenderer.render()}
// 销毁
},{key:"destroy",value:function destroy(e){this.primitive&&e.getPrimitiveById(this.primitive.id)&&e.removePrimitiveById(this.primitive.id),this.outlinePrimitive&&e.getPrimitiveById(this.outlinePrimitive.id)&&e.removePrimitiveById(this.outlinePrimitive.id),this.uuid=null,this._options=null,this.style=null,this.type=null,_superPropGet(WallPrimitiveImpl,"destroy",this,3)([])}}])}(C);
/**
   * 墙体对象的包裹实例
   * @property       {minemap.Primitive}      primitive             渲染执行的图元对象
   * @property       {minemap.Primitive}      outlinePrimitive      渲染执行的边框线图元对象
   */Pe.features=new Set,Pe.features.add(M.WALL);
/**
   * @class
   *
   * @property {WallPrimitiveImpl}   minemapInstance   minemap的包裹对象
   */
var _e=function(e){function WallFeature(e,t){var i;return _classCallCheck(this,WallFeature),(i=_callSuper(this,WallFeature,[e]))._editor=t,i.init(e),i}return _inherits(WallFeature,e),_createClass(WallFeature,[{key:"addTo",value:function addTo(e){_superPropGet(WallFeature,"addTo",this,3)([e]),this.added||(this.minemapInstance.addTo(e),this.added=!0)}
// set displayMode(mode) {
//   if (mode === FEATURE_DISPLAY_MODE.ADAPT_TO_TERRAIN) {
//     console.error("墙不具有贴地的能力");
//     return;
//   }
//   this._options.displayMode = mode;
// }
// get displayMode() {
//   return this._options.displayMode;
// }
},{key:"init",value:function init(e){this.minemapInstance=new Pe(e)}
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */},{key:"updateStyle",value:function updateStyle(e,t){_superPropGet(WallFeature,"updateStyle",this,3)([e,t])}
/**
       * 删除事件
       */},{key:"onTrash",value:function onTrash(){this.destroy(this._editor._map)}
/**
       * 设置数据
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}  data
       */},{key:"setData",value:function setData(e,t,i,r){if(!this.parent){
// 在这里判断不是组合对象中的线
var n=getFitPointsByControlPoints(this._options,e.controlPoints,t,e.modifyPoints,this.isDrawing);e.cartographic=n?n[0].points:e.controlPoints}_superPropGet(WallFeature,"setData",this,3)([e,t,i,r])}
/**
       * 销毁feature
       */},{key:"destroy",value:function destroy(e){_superPropGet(WallFeature,"destroy",this,3)([e]),this.minemapInstance=null,this.minemapImplClasses=null}}])}(D);
/*
   * @Author: lsw
   * @Date: 2023-09-26 10:21:16
   * @LastEditTime: 2024-06-17 17:22:20
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\plotArithmetic\getControlPointsNumber.js
   */function getControlPointNumberByCode(e){if(e.subType)switch(e.subType){case"polyline":case"polygon":case"attackDirection":case"curve":case"curveArrow":case"curveSurface":case"freehandLine":case"freehandPolygon":case"swallowTailAttackDirection":case"squadCombat":case"swallowTailSquadCombat":case"parallelLine":case"regularPolygon":case"wallClose":return{minPointsNumber:2,maxPointsNumber:999999999};case"fineArrow":case"fineStraightArrow":case"rectangle":case"assaultDirection":case"circle":case"leaderText":return{minPointsNumber:2,maxPointsNumber:2};case"gatheringPlace":case"lune":case"sector":case"ellipse":case"parallelogram":case"trapezoid":return{minPointsNumber:2,maxPointsNumber:3};case"arc":return{minPointsNumber:3,maxPointsNumber:3};case"pincerArrow":return{minPointsNumber:2,maxPointsNumber:4};default:return"wall"===e.type?{minPointsNumber:2,maxPointsNumber:99999999}:{minPointsNumber:1,maxPointsNumber:999999999}}else if(e.code)
// 因为标号可以细分，所以这个判断暂时这样，后期还需要一个参数
switch(e.code){case 31300:case 21800:return{minPointsNumber:2,maxPointsNumber:2};case 3e4:case 15200:case 21400:return{minPointsNumber:2,maxPointsNumber:99999999};default:return{minPointsNumber:2,maxPointsNumber:1e7}}}
/**
   * @class
   * feature的集合
   * @property   {Array<BaseFeature>}                      children               子类对象数组
   * @property   {BaseFeature | ComposedFeature | null}    parent                 父类对象
   * @property   {boolean}                                 isComposedFeature      是否为composed feature
   * @property   {IdentificationCode}                      identificationCode     标号类型识别码
   * @property   {boolean}                                 _show                  当前的feature是否显示
   * @property   {boolean}                                 added                  当前是否已经添加到地图上
   * @property   {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}     data                 当前的点位数据
   * @property   {{}}                                      _options               当前对象的options
   * @function                                             addChildren            添加父子关系
   *
   *
   */var we=function(e){
/**
     *
     * @param options
     * @param {IdentificationCode}            options.identificationCode
     * @param {boolean}                       options.draggable                 feature是否可拖拽
     * @param {BaseFeature|ComposedFeature}   options.foreignFeature            外部的feature，但是可能会和当前有些数据关联，但是并不存在空间绘制关联
     *
     * @return {IdentificationCode}
     */
function ComposedFeature(e){var t,i,r;return _classCallCheck(this,ComposedFeature),
// 组合对象的特殊地方：组合对象的动画属性对象，用户不传也没法设置，所以在这个地方默认给
null!==(t=(r=_callSuper(this,ComposedFeature,[e]))._options.style)&&void 0!==t&&t.animations||(r._options.style.animations=[]),null!==(i=r._options.style)&&void 0!==i&&i.customerMessage||(r._options.style.customerMessage={}),r.children=[],r.parent=null,r.isComposedFeature=!0,r}
/**
     * 获取options数据
     *
     * @return {*|{}}
     */return _inherits(ComposedFeature,e),_createClass(ComposedFeature,[{key:"options",get:function get(){return this._options}
/**
       * 添加一个带父子关系的逻辑关联
       *
       * @param {BaseFeature|ComposedFeature}   child
       */},{key:"addChildren",value:function addChildren(e){if(!e)throw new Error("请检查对象是否存在！");this.children.push(e),e.parent=this}
/**
       * 设置数据
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}  data
       * @param map
       * @param editor
       * @param needUpdate
       */},{key:"setData",value:function setData(e,t,i,r){var n,o,s,l;
// 这里是不是需要进对应标号的算法程序，计算出来真实的闭合点，当前的数据都是非闭合的线
// 这里在考虑是不是写成class类，等于说标号接口放到一起
if(this.data=e,!(e.controlPoints.length<getControlPointNumberByCode(this._options).minPointsNumber)){var h=clone$1(e.controlPoints),u=null!=this&&null!==(n=this.identificationCode)&&void 0!==n&&n.subType?null==this||null===(o=this.identificationCode)||void 0===o?void 0:o.subType:null==this||null===(s=this.identificationCode)||void 0===s?void 0:s.code;
// 在这里判断type类型，知道标号是不是同一高度，是的话，按照规则(最大高度？)将控制点的高度修改成统一高度
if(getUnitiveHeightByType({type:null==this||null===(l=this.identificationCode)||void 0===l?void 0:l.type,subType:u})){for(
// 同时考虑是不是贴地，是贴地就是用到真实高度，不用修改，不是的话，修改高度
var p=!1,c=0;c<this.children.length;c++){var d;"altitude"===(null===(d=this.children[c])||void 0===d||null===(d=d.minemapInstance)||void 0===d||null===(d=d.style)||void 0===d?void 0:d.displayMode)&&(p=!0)}if(p){for(
// 遍历所有，将位置点高度统一
var y=-1/0,f=0;f<h.length;f++)h[f][2]>y&&(y=h[f][2]);for(var m=0;m<h.length;m++)h[m][2]=y}}var g=getFitPointsByControlPoints(this._options,h,t,e.modifyPoints,this.isDrawing),v={};
// 判断child.length和数据components.length的关系，不相等说明有增减
if(this.children.length!==g.length){this.clear(t);for(var P=0;P<g.length;P++){var _=shallowCopy(this._options);_.type=g[P].type,// 组合feature返回点、线、面类型
defined(g[P].outlineStyle)&&(_.outlineStyle=g[P].outlineStyle),defined(g[P].symbolStyle)&&(_.symbolStyle=g[P].symbolStyle);var w=void 0;
// 实例化中传入cloneOption是为了知道composedFeature的id，用于选中
// 这里需要知道不同类型：比如线面，理论上都是矢量或是primitive，所以需要看下这里怎么判断
"line"===g[P].type?w=new ye(_,i):"point"===g[P].type?w=new le(_,i):"polygon"===g[P].type?w=new ve(_,i):"wall"===g[P].type&&(w=new _e(_,i)),this.addChildren(w),
// 组装数据：拟合点
v.cartographic=g[P].points,w.setData(v,t,i,r)}
// 这里需要重新调用重绘，因为比如删除layer重新生成的layer，在选中标号平移的过程中是没有重绘的，为了性能，在这里重绘，
i._featureRenderer.render()}else for(var T=0;T<g.length;T++)v.cartographic=g[T].points,
// 这里暂时只考虑绘制，如果特殊属性设计到删除feature，重新需要重新createFeature
"leaderText"===this._options.subType&&"point"===g[T].type&&(this.children[T].minemapInstance._options.symbolStyle=g[T].symbolStyle),this.children[T].setData(v,t,i,r)}}
/**
       * 获取数据
       * @return {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}
       */},{key:"getData",value:function getData(){return this.data}
/**
       * 渲染执行
       * @param {minemap.Map}   map
       */},{key:"render",value:function render(e){for(var t=0;t<this.children.length;t++)this.children[t].render(e)}
/**
       * 修改标号
       * @param {{cartographic: Array<Vector3>, controlPoints: Array<Vector3>}}  data
       */},{key:"featureModifyPoints",value:function featureModifyPoints(e,t,i){!function modifyPoints(e,t,i,r,n){e.type;var o=e.subType;
// 这里区分下标号，通过标号类型或是code等特殊标识，根据控制点获取拟合点：比如两个点绘制圆，圆上点就是通过接口返回
if(e.code,"leaderText"!==o)return null}(this._options,e.controlPoints,e.modifyPoints)}
/**
       * 计算一个feature之间的相互关系变更
       */},{key:"update",value:function update(){}
/**
       * 添加到地图上
       * @param       {minemap.Map}      map
       */},{key:"addTo",value:function addTo(e){if(!this.added){for(var t=0;t<this.children.length;t++)this.children[t].addTo(e);this.added=!0}}},{key:"layerIndex",get:function get(){return this._layerIndex},set:function set(e){this._layerIndex=e}
/**
       * 设定显示隐藏
       *
       */},{key:"show",get:
/**
       * 获取显示隐藏的状态
       */
function get(){return this._show}
/**
       * 获取展示方式
       * @return    {string}
       */,set:function set(e){this._show=e;for(var t=0;t<this.children.length;t++)this.children[t].show=e}},{key:"displayMode",get:function get(){return this._displayMode}
/**
       * 设置展示方式
       * @param       {string}    mode
       */,set:function set(e){this._displayMode=e;for(var t=0;t<this.children.length;t++)this.children[t].displayMode=e}
/**
       * 设置depthTest
       * @param depthTest
       */},{key:"depthTest",get:
/**
       * 获取depthTest状态
       * @return {boolean}
       */
function get(){return this._depthTest}
/**
       * 设置doubleSided双面绘制的状态
       * @param depthTest
       */,set:function set(e){this._depthTest=e;for(var t=0;t<this.children.length;t++)this.children[t].depthTest=e}},{key:"doubleSided",get:
/**
       * 获取doubleSided状态
       * @return {boolean}
       */
function get(){return this._doubleSided}
/**
       * 通过feature id 删除feature
       *
       * @param         id   要操作的feature id
       * @return {boolean}
       */,set:function set(e){this._doubleSided=e;for(var t=0;t<this.children.length;t++)this.children[t].doubleSided=e}},{key:"removeById",value:function removeById(e){for(var t=0;t<this.children.length;t++){var i=this.children[t];if(i.id===e)return this.children.splice(t,1),i.destroy(),!0}return!1}
/**
       * 依据索引位置进行数据的删除feature
       *
       * @param index
       */},{key:"removeByIndex",value:function removeByIndex(e){var t=this.children.splice(e,1);1===t.length&&t[0].destroy()}
/**
       * 清空容器
       */},{key:"clear",value:function clear(e){for(var t=0;t<this.children.length;t++)this.children[t].destroy(e);this.children=[]}
/**
       * 销毁当前对象
       */},{key:"destroy",value:function destroy(e){this.clear(e)}
/**
       * 序列化对象
       * @return {JSON}
       */},{key:"serialize",value:function serialize(){return Object.assign({data:this.data},JSON.stringify(this._options))}
/**
       * 反序列化对象
       *
       */},{key:"updateStyle",value:
/**
       * 更新样式
       *
       * @param {Object}  style   样式对象
       * @param {Object}  editor
       */
function updateStyle(e,t){for(var i=0;i<this.children.length;i++)this.children[i].updateStyle(e,t)}}],[{key:"deserialize",value:function deserialize(e){return createFeature(e)}}])}(D);
/**
   * 创建点类型的feature对象
   *
   * @param options
   *
   * @return {BaseFeature|ComposedFeature}
   */function createPointFeature(e,t){switch(e.subType){case T.SIMPLE:
/**
   * 创建简单的feature
   *
   * @param options
   * @return {PointFeature}
   */
return function createSimplePointFeature(e,t){return new le(e,t._map)}
/**
   * 创建军标的的feature
   */(e,t);case T.COMBAT:case T.MODEL:return;case T.BOUNDING_BOX:
/**
   * 创建边界点的
   */
return function createBoundingPointFeature(){return new we}
/**
   * 创建控制点的feature对象
   *
   * @param options
   */();case T.CONTROL_POINTS:return function createControlPointFeature(e){var t=shallowCopy(e);return t.updateFunction=updateControlPointsFunction,new we(t)}
/**
   *
   * @param    {ComposedFeature}    context   上下文
   */(e);default:throw new Error("创建失败"+e.subType)}}function updateControlPointsFunction(e){var t=e.getData(),i=e.children,r=t.cartographic.length-i.length,n=e.options.foreignFeature;
//更新个数
if(r>0)for(var o=i.length,s=0;s<r;s++){var l=shallowCopy(e.options);l.draggable=!0,l.properties={pointIndex:o+s},l.dragstartFun=function(){},l.dragFun=function(t,i){var r=e.getData(),o=i.target._map.getPositionByGPUPick(i.target._pos,{ignoreNoneAllowPick:!0}),s=minemap.Transforms.cartographicToCartesian3(o);r.cartesian.splice(t.options.properties.pointIndex,1,s),r.controlPoints.splice(t.options.properties.pointIndex,1,o),e.setData(r),n.setData(r)},l.dragendFun=function(){},e.addChildren(new le(l))}else if(r<0)for(;r<0;)e.removeByIndex(i.length-1),r++;
//更新位置
for(var h=0;h<i.length;h++)i[h].setData({cartesian:[t.cartesian[h]],cartographic:[t.cartographic[h]]})}
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:05:10
   * @LastEditTime: 2023-09-26 15:29:35
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\data\feature\createFeature\createLineFeature.js
   */
/**
   * 创建线型的feature对象
   *
   * @param options
   *
   * @return {BaseFeature|ComposedFeature}
   */function createLineFeature(e,t){
// switch (options.subType) {
// case LINE_FEATURE_SUB_TYPES.SIMPLE:
//     return createSimpleLineFeature(options);
// case LINE_FEATURE_SUB_TYPES.COMBAT:
//     return createLineFeatureWithDistanceIndicator(options);
// default:
//     throw new Error("wall 类型创建失败" + options.subType);
// }
/**
   * 添加最简单的feature
   * @param options
   *
   * @return {BaseFeature | ComposedFeature}
   */
return function createSimpleLineFeature(e,t){return new ye(e,t)}
/*
   * @Author: lsw
   * @Date: 2023-10-20 10:32:58
   * @LastEditTime: 2023-10-30 10:25:43
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\data\feature\createFeature\createPolygonFeature.js
   */
/**
   * 创建多边形型的feature对象
   *
   * @param options
   *
   * @return {BaseFeature|ComposedFeature}
   */(e,t)}function createPolygonFeature(e,t){
/**
   * 添加最简单的feature
   * @param options
   *
   * @return {BaseFeature | ComposedFeature}
   */
return function createSimplePolygonFeature(e,t){return new ve(e,t)}
/**
   * 创建墙的feature
   *
   * @param options
   * @param {string}     options.subType    子分类
   */(e,t)}function createWallFeature(e){switch(e.subType){case k.SIMPLE:
/**
   * 添加最简单的feature
   * @param options
   *
   * @return {BaseFeature | ComposedFeature}
   */
return function createSimpleWallFeature(e){return new _e(e)}
/**
   * 添加带文字距离指示器的feature
   * @param options
   *
   * @return {ComposedFeature}
   */(e);case k.WALL_WITH_INDICATOR:
// 组合feature等于说是在这里一直在case
return function createWallFeatureWithDistanceIndicator(e){var t=JSON.parse(JSON.stringify(e));t.updateFunction=updateWallIndicator;var i=new we(t),r=new _e(e),n=new le(e);return i.addChildren(r),i.addChildren(n),i}
/**
   * 更新墙的指示点位
   * 嵌套关系 composed feature-> wall feature -> wall primitive impl -> wall primitive
   *                        |
   *                        -> composed feature-> point feature 1   指示器点位
   *                                           |
   *                                           -> point feature 2
   *                                           |  ...
   *                                           -> point feature n
   *
   * 此时需要在最顶层注册更新函数，通过遍历wall feature中的点位来更新指示器点位以及相关显示内容
   *
   *
   * @param    {ComposedFeature}    context
   */(e);default:throw new Error("wall 类型创建失败"+e.subType)}}function updateWallIndicator(e){
// const wallFeature = context.children[0];
e.children[1]}
/*
   * @Author: lsw
   * @Date: 2023-09-26 10:21:16
   * @LastEditTime: 2023-10-10 11:16:22
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\data\feature\createFeature\createComposedFeature.js
   */
/**
   * 创建组合的feature
   *
   * @param options
   * @param {string}     options.subType    子分类
   */
/*
   * @Author: lsw
   * @Date: 2023-09-15 17:05:10
   * @LastEditTime: 2023-10-31 14:48:00
   * @LastEditors: lsw
   * @Description:
   * @FilePath: \primitivePlot\src\data\feature\createFeature\createFeature.js
   */
/**
   * 创建feature对象的工厂类
   *
   * @param options
   * @param {string}                    options.type
   * @param {{string:{string:any}}}     options.style       所有类型的style，每个feature需要自己去适配
   */
function createFeature(e,t){switch(e.identificationCode||(e.identificationCode=new I({type:e.type,subType:e.subType,code:e.code,id:e.id||function b(e){return e?(e^16*Math.random()>>e/4).toString(16):
//$FlowFixMe: Flow doesn't like the implied array literal conversion here
([1e7]+-[1e3]+-4e3+-8e3+-1e11).replace(/[018]/g,b)}()})),e.type){case m:return createPointFeature(e,t);case g:return createLineFeature(e,t);case v:return createPolygonFeature(e,t);case P:return createWallFeature(e);case _:return function createComposedFeature(e,t){return new we(e,t)}(e,t);default:throw new Error("非法的feature类型"+e.type)}}var Te=function(){
/**
     * 对象创建后必要的准备工作，如，设定editor，设定history对象，设定样式等
     *
     * @property  {Editor}   editor    传入的editor对象
     * @property {{}} options
     * @property {string}                        options.type                            标绘符号类型
     * @property {string}                        options.subType                         标号名称类型
     * @property {string}                        options.code                            标绘符号编码
     * @property {style}                         [options.style = {}]                    标绘符号样式
     * @property {string}                        [options.id]                            标绘对象的唯一标识
     */
return _createClass((function EmptyDrawMode(){_classCallCheck(this,EmptyDrawMode),this.count=0}),[{key:"prepare",value:function prepare(e,t){this._editor=e,this.count&&(this.count=0),t.style||(
// 默认空对象
t.style={})}
/**
       * 开始执行命令前的初始化设定，每个符号都会经过这里一次！
       *
       * @param {{}} options
       * @param {string}                        options.type                            标绘符号类型
       * @param {string}                        options.subType                         标号名称类型
       * @param {string}                        options.code                            标绘符号编码
       * @param {style}                         [options.style = {}]                    标绘符号样式
       * @param {string}                        [options.id]                            标绘对象的唯一标识
       */},{key:"onSetup",value:function onSetup(){}
/**
       * 鼠标点击或是移动触发数据更新
       * @param {string}  state
       * @param {}        e
       */},{key:"clickAnywhere",value:function clickAnywhere(){
// 如果未选中则是选择了添加点位
}},{key:"clickOnVertex",value:function clickOnVertex(){}
/**
       * 鼠标移动事件
       *
       * @param state
       * @param e
       */},{key:"onMouseMove",value:function onMouseMove(){}
/**
       * 触摸平移事件
       *
       * @param state
       * @param e
       */},{key:"onTouchMove",value:function onTouchMove(e,t){this.onMouseMove(e,t)}
/**
       * 点击事件
       *
       * @param state
       * @param e
       */},{key:"onClick",value:function onClick(){}
// onTap(state, e) {
//   this.onClick(state, e);
// }
/**
       * 按键抬起事件
       * @param state
       * @param e
       */},{key:"onKeyUp",value:function onKeyUp(){}
/**
       * 鼠标点击抬起事件
       * @param state
       * @param e
       */},{key:"onMouseUp",value:function onMouseUp(){}
/**
       * 结束事件
       *
       * @param state
       */},{key:"onStop",value:function onStop(){}},{key:"toDisplayFeatures",value:function toDisplayFeatures(){}
/**
       * 删除事件
       *
       * @param state
       */},{key:"onTrash",value:function onTrash(){}
/**
       * 编程标绘结束
       * @private
       */},{key:"changeFinishDraw",value:function changeFinishDraw(){this._feature=null,this.count=0,this._editor=null}
/**
       * 添加鼠标点击记录
       *
       * @param data  标号的位置数据
       */},{key:"addCommand",value:function addCommand(e){if(getControlPointNumberByCode(this._feature._options).minPointsNumber<=e.controlPoints.length){
// 加上判断记录有效的数据，比如多边形，最少需要三个点
var t=this._feature,i=t._options;if(!function getValidPositionsRecord(e,t){if(e.subType)switch(e.subType){case"polygon":case"sector":case"ellipse":case"parallelogram":case"regularPolygon":case"trapezoid":case"lune":case"arc":case"curve":case"curvedSurface":case"freehandPolygon":case"gatheringPlace":case"pincerArrow":return t>2;default:return!0}}(i,e.controlPoints.length))return;
// 样式
if(t.children){if(t.children.length){for(var r={},n=0;n<t.children.length;n++){var o=t.children[n];Object.assign(r,o.minemapInstance.style)}i.style=r}
// 控制点
}else{var s={};Object.assign(s,t.minemapInstance.style),i.style=s}var l=featureDataClone(e);this._editor.history.addCommand(new f({type:1,action:0,positions:l,id:this._feature.id,options:i}))}}}])}();
/**
   * Bind instance methods
   * @function abind
   * @param {Object} instance - Instance to bind
   * @param {Object} [options={}] - Optional settings
   * @param {Object} [options.proto=getPrototypeOf(instance)] - Prototype to bind
   * @param {string[]} [options.excludes] - Names to exclude
   * @returns {Object} instance - Bounded instance
   */
/** @lends abind */
/**
   * Auto bind instance methods of classes.
   * @module abind
   * @version 1.0.5
   */
const ke=function abind$1(e,t={}){const{proto:i=Object.getPrototypeOf(e),excludes:r=[]}=t,n=Object.getOwnPropertyNames(i).filter((e=>!~r.indexOf(e)));for(const t of n){let{get:r,set:n}=Object.getOwnPropertyDescriptor&&Object.getOwnPropertyDescriptor(i,t);if(!/^__/.test(t)&&(r||n)){Object.defineProperty(e,t,{get:r,set:n});continue}let o=i[t];"function"==typeof o&&(e[t]=o.bind(e))}return e};let be=ke.bind(i);Object.assign(be,ke,{abind:ke});
/**
   * 墙绘制类
   * @property {{}} options
   * @property {string}                        options.type                            标绘符号类型
   * @property {string}                        options.subType                         标号名称类型
   * @property {string}                        options.code                            标绘符号编码
   * @property {style}                         [options.style = {}]                    标绘符号样式
   * @property {string}                        [options.id]                            标绘对象的唯一标识
   */
var Me,Oe=function(e){function WallDrawMode(e){return _classCallCheck(this,WallDrawMode),_callSuper(this,WallDrawMode,[e])}
/**
     * 对象创建后必要的准备工作，如，设定editor，设定history对象，设定样式等
     *
     * @param  {Editor}   editor    传入的editor对象
     * @param {{}} options
     * @param {string}                        options.type                            标绘符号类型
     * @param {string}                        options.subType                         标号名称类型
     * @param {string}                        options.code                            标绘符号编码
     * @param {style}                         [options.style = {}]                    标绘符号样式
     * @param {string}                        [options.id]                            标绘对象的唯一标识
     */return _inherits(WallDrawMode,e),_createClass(WallDrawMode,[{key:"prepare",value:function prepare(e,t){_superPropGet(WallDrawMode,"prepare",this,3)([e,t])}
/**
       * 开始执行命令前的初始化设定，每个符号都会经过这里一次！
       *
       * @param {{}} options
       * @param {string}                        options.type                            标绘符号类型
       * @param {string}                        options.subType                         标号名称类型
       * @param {string}                        options.code                            标绘符号编码
       * @param {style}                         [options.style = {}]                    标绘符号样式
       * @param {string}                        [options.id]                            标绘对象的唯一标识
       */},{key:"onSetup",value:function onSetup(e){
//todo 创建对应的feature
if(this._editor._featureEditor.status==Q)this._feature=createFeature(e,this._editor),this._editor.history.dataStore.addFeatureInstance(this._feature);else if(this._editor._featureEditor.status==Z){if(this._feature=this._editor.history.dataStore.getFeatureInstancesById(e.id),!this._feature.minemapInstance.style.allowPick)return void(this._editor.selectedFeature=null);this._editor.selectedFeature=this._feature,this._editor._controlPointsFeature.destroyHelpDom(),this._editor._controlPointsFeature.initHelpDom(this._feature)}}
/**
       * 鼠标点击或是移动触发数据更新
       * @param {string}  state
       * @param {}        e
       */},{key:"clickAnywhere",value:function clickAnywhere(e,t){if(e===Z)this.clickOnVertex(e,t);else if(e==Q){var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();0===r.controlPoints.length?r.controlPoints.push(i):
// 这里需要注意节流问题和同时两点在一个地方问题
this.count<r.controlPoints.length&&(r.controlPoints.pop(),r.controlPoints.push(i)),this._feature.setData(r,this._editor._map,this._editor),this._editor.fire(c.DRAW_CONTROLPOINTADD,{feature:this._feature}),this.addCommand(r),this._editor._featureRenderer.render()}}
/**
       * 鼠标点击或是移动触发数据更新
       * @param {string}  state
       * @param {}        e
       */},{key:"mouseMoveAnywhere",value:function mouseMoveAnywhere(e,t){if(e==Q){var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();r.controlPoints.length==this.count?r.controlPoints.push(i):r.controlPoints.splice(r.controlPoints.length-1,1,i),this._feature.setData(r,this._editor._map,this._editor),this._editor._featureRenderer.render()}}
/**
       *
       * @param {string}  state
       * @param {}        e
       */},{key:"clickOnVertex",value:function clickOnVertex(){
// if (!this._controlPointsFeature) {
//   this._controlPointsFeature = createFeature({
//     type: POINT_FEATURE,
//     subType: POINT_FEATURE_SUB_TYPES.CONTROL_POINTS,
//   });
//   this._controlPointsFeature.setData(this._feature.getData());
//   this._editor.history.dataStore.addFeatureInstance(
//     this._controlPointsFeature,
//   );
// }
}
/**
       * 鼠标移动事件
       *
       * @param state
       * @param e
       */},{key:"onMouseMove",value:function onMouseMove(e,t){e===Q&&(0===this.count||this.mouseMoveAnywhere(e,t))}
/**
       * 触摸平移事件
       *
       * @param state
       * @param e
       */},{key:"onTouchMove",value:function onTouchMove(e,t){this.onMouseMove(e,t)}
/**
       * 点击事件
       *
       * @param state
       * @param e
       */},{key:"onClick",value:function onClick(e,t){this.clickAnywhere(e,t),this._feature&&this.count++}
// onTap(state, e) {
//   this.onClick(state, e);
// }
/**
       * 按键抬起事件
       * @param state
       * @param e
       */},{key:"onKeyUp",value:function onKeyUp(){
//todo 如果有效将会创建一个command
}
/**
       * 鼠标点击抬起事件
       * @param state
       * @param e
       */},{key:"onMouseUp",value:function onMouseUp(){
//todo 如果有效将会创建一个command
}
/**
       * 结束事件
       *
       * @param state 标绘状态
       * @param e event
       */},{key:"onStop",value:function onStop(e){
//todo 如果有效将会创建一个command
if(this.count<1)this.onTrash(e);else{
// 绘制结束，请求服务进行贴地重绘
var t=this._feature.getData();this._feature.setData(t,this._editor._map,this._editor,!0)}this._editor.fire(c.DRAW_END,{feature:this._feature}),this._feature=null,this.count=0,this._editor=null}},{key:"toDisplayFeatures",value:function toDisplayFeatures(){}
/**
       * 删除事件
       *
       * @param state
       */},{key:"onTrash",value:function onTrash(e){this._feature.onTrash(e)}}])}(Te),Se=function(e){function PointDrawMode(e){return _classCallCheck(this,PointDrawMode),_callSuper(this,PointDrawMode,[e])}
/**
     * 对象创建后必要的准备工作，如，设定editor，设定history对象，设定样式等
     *
     * @param  {Editor}   editor    传入的editor对象
     * @param {{}} options
     * @param {string}                        options.type                            标绘符号类型
     * @param {string}                        options.subType                         标号名称类型
     * @param {string}                        options.code                            标绘符号编码
     * @param {style}                         [options.style = {}]                    标绘符号样式
     * @param {string}                        [options.id]                            标绘对象的唯一标识
     */return _inherits(PointDrawMode,e),_createClass(PointDrawMode,[{key:"prepare",value:function prepare(e,t){_superPropGet(PointDrawMode,"prepare",this,3)([e,t])}
/**
       * 开始执行命令前的初始化设定，每个符号都会经过这里一次！
       *
       * @param  options
       * @param  {string}          options.type          feature对象类型
       * @param  {string}          options.subType       feature子类型
       * @param  {string}          options.code    军标符号
       * @param  {{string:any}}    options.style         军标样式
       */},{key:"onSetup",value:function onSetup(e){if(this._options=e,this._editor._featureEditor.status==Q)this._feature=createFeature(e,this._editor),this._editor.history.dataStore.addFeatureInstance(this._feature);else if(this._editor._featureEditor.status==Z){if(this._feature=this._editor.history.dataStore.getFeatureInstancesById(e.id),!this._feature.minemapInstance.style.allowPick)return void(this._editor.selectedFeature=null);this._editor.selectedFeature=this._feature,
// 这里考虑下，是不是选中后，再次选中，这种情况不触发这个接口: 优化
this._editor._controlPointsFeature.destroyHelpDom(),this._editor._controlPointsFeature.initHelpDom(this._feature)}}
/**
       * 鼠标点击或是移动触发数据更新
       * @param {string}  state
       * @param {}        e
       */},{key:"clickAnywhere",value:function clickAnywhere(e,t){if(e===Z)this.clickOnVertex(e,t);else if(e==Q){var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();r.controlPoints.push(i),r.cartographic.push(i),this._feature.setData(r,this._editor._map,this._editor),this._editor.fire(c.DRAW_CONTROLPOINTADD,{feature:this._feature}),this.addCommand(r),this._editor._featureEditor.onEnd(),this.onStop(e,t),this._editor._featureRenderer.render()}}},{key:"clickOnVertex",value:function clickOnVertex(){
// return this.changeMode(Constants.modes.SIMPLE_SELECT, {
//   featureIds: [state.polygon.id],
// });
}},{key:"onMouseMove",value:function onMouseMove(){}},{key:"onTouchMove",value:function onTouchMove(){}
/**
       * 点击事件
       *
       * @param state
       * @param e
       */},{key:"onClick",value:function onClick(e,t){this.clickAnywhere(e,t),this.count++}
// onTap(state, e) {}
},{key:"onKeyUp",value:function onKeyUp(){}
/**
       * 结束事件
       */},{key:"onStop",value:function onStop(){this._editor.fire(c.DRAW_END,{feature:this._feature})}},{key:"toDisplayFeatures",value:function toDisplayFeatures(){}},{key:"onTrash",value:function onTrash(){}}])}(Te),Ie=function(e){function ComposedDrawMode(e){return _classCallCheck(this,ComposedDrawMode),_callSuper(this,ComposedDrawMode,[e])}
/**
     * 对象创建后必要的准备工作，如，设定editor，设定history对象，设定样式等
     *
     * @param  {Editor}   editor    传入的editor对象
     * @param {{}} options
     * @param {string}                        options.type                            标绘符号类型
     * @param {string}                        options.subType                         标号名称类型
     * @param {string}                        options.code                            标绘符号编码
     * @param {style}                         [options.style = {}]                    标绘符号样式
     * @param {string}                        [options.id]                            标绘对象的唯一标识
     */return _inherits(ComposedDrawMode,e),_createClass(ComposedDrawMode,[{key:"prepare",value:function prepare(e,t){_superPropGet(ComposedDrawMode,"prepare",this,3)([e,t])}
/**
       * 开始执行命令前的初始化设定，每个符号都会经过这里一次！
       *
       * @param {{}} options
       * @param {string}                        options.type                            标绘符号类型
       * @param {string}                        options.subType                         标号名称类型
       * @param {string}                        options.code                            标绘符号编码
       * @param {style}                         [options.style = {}]                    标绘符号样式
       * @param {string}                        [options.id]                            标绘对象的唯一标识
       */},{key:"onSetup",value:function onSetup(e){if(
//todo 创建对应的feature
this._options=e,this._editor._featureEditor.status==Q)this._feature=createFeature(e,this._editor),this._editor.history.dataStore.addFeatureInstance(this._feature);else if(this._editor._featureEditor.status==Z){this._feature=this._editor.history.dataStore.getFeatureInstancesById(e.id);
// 这里加判断如果不能选中，就不走下面了，区分组合feature和单独feature
for(var t=0;t<this._feature.children.length;t++)if(!this._feature.children[t].minemapInstance.style.allowPick)return void(this._editor.selectedFeature=null);this._editor.selectedFeature=this._feature,
// 这里考虑下，是不是选中后，再次选中，这种情况不触发这个接口: 优化
this._editor._controlPointsFeature.destroyHelpDom(),this._editor._controlPointsFeature.initHelpDom(this._feature)}}
// 这里区分点击和鼠标平移，是为了有些特殊标号在移动和点击，需要区分
/**
       * 鼠标点击触发数据更新
       * @param {string}  state
       * @param {event}        e
       */},{key:"clickAnywhere",value:function clickAnywhere(e,t){if(e===Z)this.clickOnVertex(e,t);else if(e==Q){var i,r,n=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),o=this._feature.getData();
// 这里判断是不是多边形，且判断是多边形的情况下是不相交，相交需要触发事件
if(o.controlPoints.length>0?this.count<o.controlPoints.length&&(o.controlPoints.pop(),o.controlPoints.push(n)):o.controlPoints.push(n),"composed"===(null===(i=this._feature)||void 0===i||null===(i=i._options)||void 0===i?void 0:i.type)&&"polygon"===(null===(r=this._feature)||void 0===r||null===(r=r._options)||void 0===r?void 0:r.subType)&&o.controlPoints.length>2&&isSelfIntersection(o.controlPoints))return this.count--,o.controlPoints.pop(),void this._editor.fire(c.DRAW_INTERSECT,{feature:this._feature});
// 判断鼠标点和标号所需最大控制点个数
getControlPointNumberByCode(this._options).maxPointsNumber===o.controlPoints.length?(
// 删除多余的点，防止控制点数据不对
this._feature.setData(o,this._editor._map,this._editor),this.addCommand(o),this._editor.fire(c.DRAW_CONTROLPOINTADD,{feature:this._feature}),this._editor._featureEditor.onEnd(),this.onStop(e,t)):(this._feature.setData(o,this._editor._map,this._editor),this.addCommand(o),this._editor.fire(c.DRAW_CONTROLPOINTADD,{feature:this._feature}),this._editor._featureRenderer.render())}}
/**
       * 移动触发数据更新
       * @param {string}  state
       * @param {event}        e
       */},{key:"mousemoveAnywhere",value:function mousemoveAnywhere(e,t){if(e==Q){var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();r.controlPoints.length==this.count?r.controlPoints.push(i):r.controlPoints.splice(r.controlPoints.length-1,1,i),this._feature.setData(r,this._editor._map,this._editor),this._editor._featureRenderer.render()}}
/**
       *
       * @param {string}  state
       * @param {}        e
       */},{key:"clickOnVertex",value:function clickOnVertex(){
// if (!this._controlPointsFeature) {
//   this._controlPointsFeature = createFeature({
//     type: POINT_FEATURE,
//     subType: POINT_FEATURE_SUB_TYPES.CONTROL_POINTS,
//   });
//   this._controlPointsFeature.setData(this._feature.getData());
//   this._editor.history.dataStore.addFeatureInstance(
//     this._controlPointsFeature
//   );
// }
}
/**
       * 鼠标移动事件
       *
       * @param state
       * @param e
       */},{key:"onMouseMove",value:function onMouseMove(e,t){e===Q&&(0===this.count||(this.mousemoveAnywhere(e,t),"freehandPolygon"===this._options.subType&&this.count>=2&&
// 这里判断类型，count++
this.count++))}
/**
       * 触摸平移事件
       *
       * @param state
       * @param e
       */},{key:"onTouchMove",value:function onTouchMove(e,t){this.onMouseMove(e,t)}
/**
       * 点击事件
       *
       * @param state
       * @param e
       */},{key:"onClick",value:function onClick(e,t){this.clickAnywhere(e,t),
// 判断标号是否绘制完成
this._feature&&this.count++}
// onTap(state, e) {
//   this.onClick(state, e);
// }
/**
       * 按键抬起事件
       * @param state
       * @param e
       */},{key:"onKeyUp",value:function onKeyUp(){
//todo 如果有效将会创建一个command
}
/**
       * 鼠标点击抬起事件
       * @param state
       * @param e
       */},{key:"onMouseUp",value:function onMouseUp(){
//todo 如果有效将会创建一个command
}
/**
       * 结束事件
       *
       * @param state 标绘状态
       * @param e event
       */},{key:"onStop",value:function onStop(e,t){if(2===this.count&&this._feature.children.length<2)this.onTrash(e),this._editor._history._dataStore.removeFeatureInstanceById(this._feature.id),this._feature=null;else{if(this._feature.getData().controlPoints.length<getControlPointNumberByCode(this._options).minPointsNumber){
// 比如圆盒多边形，第二个点右键结束
var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();r.controlPoints.push(i),this._feature.setData(r,this._editor._map,this._editor),this.addCommand(r)}
// 这里判断闭合墙体，在绘制结束，需要重新请求数据进行重绘
if("closeWall"===this._options.subType){var n=this._feature.getData();this._feature.setData(n,this._editor._map,this._editor,!0)}}this._editor.fire(c.DRAW_END,{feature:this._feature}),this._feature=null,this.count=0,this._editor=null,this._options=null}},{key:"toDisplayFeatures",value:function toDisplayFeatures(){}
/**
       * 删除事件
       *
       * @param state
       */},{key:"onTrash",value:function onTrash(e){for(var t=0;t<this._feature.children.length;t++)this._feature.children[t].onTrash(e)}}])}(Te),Ce=function(e){function LineDrawMode(e){return _classCallCheck(this,LineDrawMode),_callSuper(this,LineDrawMode,[e])}
/**
     * 对象创建后必要的准备工作，如，设定editor，设定history对象，设定样式等
     *
     * @param  {Editor}   editor    传入的editor对象
     * @param {{}} options
     * @param {string}                        options.type                            标绘符号类型
     * @param {string}                        options.subType                         标号名称类型
     * @param {string}                        options.code                            标绘符号编码
     * @param {style}                         [options.style = {}]                    标绘符号样式
     * @param {string}                        [options.id]                            标绘对象的唯一标识
     */return _inherits(LineDrawMode,e),_createClass(LineDrawMode,[{key:"prepare",value:function prepare(e,t){_superPropGet(LineDrawMode,"prepare",this,3)([e,t])}
/**
       * 开始执行命令前的初始化设定，每个符号都会经过这里一次！
       *
       * @param {{}} options
       * @param {string}                        options.type                            标绘符号类型
       * @param {string}                        options.subType                         标号名称类型
       * @param {string}                        options.code                            标绘符号编码
       * @param {style}                         [options.style = {}]                    标绘符号样式
       * @param {string}                        [options.id]                            标绘对象的唯一标识
       */},{key:"onSetup",value:function onSetup(e){if(
//todo 创建对应的feature
this._options=e,this._editor._featureEditor.status==Q)this._feature=this.setFeature(e,this._editor),this._editor.history.dataStore.addFeatureInstance(this._feature);else if(this._editor._featureEditor.status==Z){var t;
// 这里加判断如果不能选中，就不走下面了，区分组合feature和单独feature
if(this._feature=this._editor.history.dataStore.getFeatureInstancesById(e.id),!this._feature.minemapInstance.style.allowPick)return void(this._editor.selectedFeature=null);(null===(t=this._editor.selectedFeature)||void 0===t?void 0:t.id)===this._feature.id?(
// 第二次选中同一个标号，需要对标号进行中间的加点计算
this._editor._controlPointsFeature.destroyHelpDom(),this._editor._controlPointsFeature.initHelpDom(this._feature,!0),this._editor.hasMidMarkerState=!0):(this._editor.hasMidMarkerState=!1,this._editor.selectedFeature=this._feature,
// 这里考虑下，是不是选中后，再次选中，这种情况不触发这个接口: 优化
this._editor._controlPointsFeature.destroyHelpDom(),this._editor._controlPointsFeature.initHelpDom(this._feature))}}
/**
       * 鼠标点击或是移动触发数据更新
       * @param {string}  state
       * @param {}        e
       */},{key:"clickAnywhere",value:function clickAnywhere(e,t){if(e===Z)this.clickOnVertex(e,t);else if(e==Q){var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();0===r.controlPoints.length?r.controlPoints.push(i):
// 这里需要注意节流问题和同时两点在一个地方问题
this.count<r.controlPoints.length&&(r.controlPoints.pop(),r.controlPoints.push(i)),
// 判断鼠标点和标号所需最大控制点个数
getControlPointNumberByCode(this._options).maxPointsNumber===r.controlPoints.length?(this._feature.isDrawing=!1,this._feature.setData(r,this._editor._map,this._editor),this.addCommand(r),this._editor.fire(c.DRAW_CONTROLPOINTADD,{feature:this._feature}),this._editor._featureEditor.onEnd(),this.onStop(e,t)):(this._feature.setData(r,this._editor._map,this._editor),this._editor.fire(c.DRAW_CONTROLPOINTADD,{feature:this._feature}),this.addCommand(r),this._editor._featureRenderer.render())}}
/**
       * 鼠标点击或是移动触发数据更新
       * @param {string}  state
       * @param {}        e
       */},{key:"mousemovwAnywhere",value:function mousemovwAnywhere(e,t){if(e==Q){var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();r.controlPoints.length==this.count?r.controlPoints.push(i):r.controlPoints.splice(r.controlPoints.length-1,1,i),this._feature.setData(r,this._editor._map,this._editor),this._editor._featureRenderer.render()}}
/**
       *
       */},{key:"clickOnVertex",value:function clickOnVertex(){}
/**
       * 鼠标移动事件
       *
       * @param state
       * @param e
       */},{key:"onMouseMove",value:function onMouseMove(e,t){e===Q&&(0===this.count||(this.mousemovwAnywhere(e,t),"freehandLine"===this._options.subType&&
// 这里判断类型，是的count++
this.count++))}
/**
       * 触摸平移事件
       *
       * @param state
       * @param e
       */},{key:"onTouchMove",value:function onTouchMove(e,t){this.onMouseMove(e,t)}
/**
       * 点击事件
       *
       * @param state
       * @param e
       */},{key:"onClick",value:function onClick(e,t){this.clickAnywhere(e,t),this.count++}
/**
       * 按键抬起事件
       */},{key:"onKeyUp",value:function onKeyUp(){
//todo 如果有效将会创建一个command
}
/**
       * 鼠标点击抬起事件
       */},{key:"onMouseUp",value:function onMouseUp(){
//todo 如果有效将会创建一个command
}
/**
       * 结束事件
       *
       * @param state 标绘状态
       */},{key:"onStop",value:function onStop(e){var t,i=this._feature.getData();(this.count<=1||"arc"===this._options.subType&&(null==i||null===(t=i.controlPoints)||void 0===t?void 0:t.length)<3)&&(this.onTrash(e),this._editor._history._dataStore.removeFeatureInstanceById(this._feature.id)),this._editor.fire(c.DRAW_END,{feature:this._feature}),this._feature=null,this.count=0,this._editor=null}},{key:"toDisplayFeatures",value:function toDisplayFeatures(){}
/**
       * 删除事件
       *
       * @param state
       */},{key:"onTrash",value:function onTrash(e){this._feature.onTrash(e)}},{key:"setFeature",value:function setFeature(e,t){return createFeature(e,t)}}])}(Te),Ae=function(e){function PolygonDrawMode(e){return _classCallCheck(this,PolygonDrawMode),_callSuper(this,PolygonDrawMode,[e])}
/**
     * 对象创建后必要的准备工作，如，设定editor，设定history对象，设定样式等
     *
     * @param  {Editor}   editor    传入的editor对象
     * @param {{}} options
     * @param {string}                        options.type                            标绘符号类型
     * @param {string}                        options.subType                         标号名称类型
     * @param {string}                        options.code                            标绘符号编码
     * @param {style}                         [options.style = {}]                    标绘符号样式
     * @param {string}                        [options.id]                            标绘对象的唯一标识
     */return _inherits(PolygonDrawMode,e),_createClass(PolygonDrawMode,[{key:"prepare",value:function prepare(e,t){_superPropGet(PolygonDrawMode,"prepare",this,3)([e,t])}
/**
       * 开始执行命令前的初始化设定，每个符号都会经过这里一次！
       *
       * @param  {{}}              options
       * @param  {string}          options.type          feature对象类型
       * @param  {string}          options.subType       feature子类型
       * @param  {string}          options.code          军标符号
       * @param  {{string:any}}    options.style         军标样式
       * @param  {string}          options.id            feature对象的id
       */},{key:"onSetup",value:function onSetup(e){if(
//todo 创建对应的feature
this._options=e,this._editor._featureEditor.status==Q)this._feature=createFeature(e,this._editor),this._editor.history.dataStore.addFeatureInstance(this._feature);else if(this._editor._featureEditor.status==Z){
// 这里加判断如果不能选中，就不走下面了，区分组合feature和单独feature
if(this._feature=this._editor.history.dataStore.getFeatureInstancesById(e.id),!this._feature.minemapInstance.style.allowPick)return void(this._editor.selectedFeature=null);this._editor.selectedFeature=this._feature,
// 这里考虑下，是不是选中后，再次选中，这种情况不触发这个接口: 优化
this._editor._controlPointsFeature.destroyHelpDom(),this._editor._controlPointsFeature.initHelpDom(this._feature)}}
// 这里区分点击和鼠标平移，是为了有些特殊标号在移动和点击，需要区分
/**
       * 鼠标点击触发数据更新
       * @param {string}  state
       * @param {event}        e
       */},{key:"clickAnywhere",value:function clickAnywhere(e,t){if(e===Z)this.clickOnVertex(e,t);else if(e==Q){var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();r.controlPoints.length>0?(r.controlPoints.pop(),r.controlPoints.push(i)):r.controlPoints.push(i),
// 判断鼠标点和标号所需最大控制点个数
getControlPointNumberByCode(this._options).maxPointsNumber===r.controlPoints.length?(
// 删除多余的点，防止控制点数据不对
this._feature.setData(r,this._editor._map,this._editor),this.addCommand(r),this._editor._featureEditor.onEnd(),this.onStop(e,t)):(this._feature.setData(r,this._editor._map,this._editor),this.addCommand(r),this._editor._featureRenderer.render())}}
/**
       * 移动触发数据更新
       * @param {string}  state
       * @param {event}        e
       */},{key:"mousemoveAnywhere",value:function mousemoveAnywhere(e,t){if(e===Q){var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();r.controlPoints.length===this.count?r.controlPoints.push(i):r.controlPoints.splice(r.controlPoints.length-1,1,i),
// 判断鼠标点和标号所需最大控制点个数
getControlPointNumberByCode(this._options).maxPointsNumber<=r.controlPoints.length?(
// 删除多余的点，防止控制点数据不对
r.controlPoints.splice(r.controlPoints.length-1,1),this._feature.isDrawing=!1,this._feature.setData(r,this._editor._map,this._editor),this._editor._featureEditor.onEnd(),this.onStop(e,t)):(this._feature.setData(r,this._editor._map,this._editor),this._editor._featureRenderer.render())}}
/**
       *
       */},{key:"clickOnVertex",value:function clickOnVertex(){
// if (!this._controlPointsFeature) {
//   this._controlPointsFeature = createFeature({
//     type: POINT_FEATURE,
//     subType: POINT_FEATURE_SUB_TYPES.CONTROL_POINTS,
//   });
//   this._controlPointsFeature.setData(this._feature.getData());
//   this._editor.history.dataStore.addFeatureInstance(
//     this._controlPointsFeature
//   );
// }
}
/**
       * 鼠标移动事件
       *
       * @param state
       * @param e
       */},{key:"onMouseMove",value:function onMouseMove(e,t){e===Q&&(0===this.count||this.mousemoveAnywhere(e,t))}
/**
       * 触摸平移事件
       *
       * @param state
       * @param e
       */},{key:"onTouchMove",value:function onTouchMove(e,t){this.onMouseMove(e,t)}
/**
       * 点击事件
       *
       * @param state
       * @param e
       */},{key:"onClick",value:function onClick(e,t){this.clickAnywhere(e,t),this.count++}
// onTap(state, e) {
//   this.onClick(state, e);
// }
/**
       * 按键抬起事件
       */},{key:"onKeyUp",value:function onKeyUp(){
//todo 如果有效将会创建一个command
}
/**
       * 鼠标点击抬起事件
       */},{key:"onMouseUp",value:function onMouseUp(){
//todo 如果有效将会创建一个command
}
/**
       * 结束事件
       *
       * @param state 标绘状态
       * @param e event
       */},{key:"onStop",value:function onStop(e,t){if(this.count<2)this.onTrash(e),this._editor._history._dataStore.removeFeatureInstanceById(this._feature.id);else{var i=this._editor._map.getPositionByGPUPick(t.point,{ignoreNoneAllowPick:!0}),r=this._feature.getData();r.controlPoints.length==this.count?1===r.controlPoints.length&&r.controlPoints[0][0]===i[0]&&r.controlPoints[0][1]===i[1]&&r.controlPoints[0][2]===i[2]?
// 解决标绘开始直接双击圆绘制，导致圆数据不对，报错问题
// 需要解决点击瞬间平移，两点相等，count--为0，mousemove中count===0，return
"click"===t.type&&this.count--:r.controlPoints.push(i):r.controlPoints.splice(r.controlPoints.length-1,1,i),getControlPointNumberByCode(this._options).maxPointsNumber<r.controlPoints.length&&
// 删除多余的点，防止控制点数据不对
r.controlPoints.splice(r.controlPoints.length-1,1),this._feature.setData(r,this._editor._map,this._editor),this.addCommand(r)}this._editor.fire(c.DRAW_END,{feature:this._feature}),this._feature=null,this.count=0,this._editor=null}},{key:"toDisplayFeatures",value:function toDisplayFeatures(){}
/**
       * 删除事件
       *
       * @param state
       */},{key:"onTrash",value:function onTrash(e){this._feature.onTrash(e)}}])}(Te),De=new Oe,xe=new Se,Fe=new Ie,Le=new Ce,Ee=new Ae,Re=_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty({},S.DRAW_WALL,De),S.DRAW_POINT,xe),S.DRAW_COMPOSED,Fe),S.DRAW_LINE,Le),S.DRAW_POLYGON,Ee),Be=new Te,Ve=function(){
/**
     *
     * 准备绘制状态
     */
return _createClass((function FeatureEditor(e){var t=e.history,i=e.map,r=e.editor;_classCallCheck(this,FeatureEditor),this._history=t,this._map=i,this._editor=r,this.status=J}),[{key:"prepare",value:function prepare(){this.status=ee}},{key:"edit",value:function edit(){}
/**
       * 切换绘制模式
       *
       * @param {{}} options
       * @param {string}                        options.type                            标绘符号类型
       * @param {string}                        options.subType                         标号名称类型
       * @param {string}                        options.code                            标绘符号编码
       * @param {style}                         [options.style = {}]                    标绘符号样式
       * @param {string}                        [options.id]                            标绘对象的唯一标识
       */},{key:"changeMode",value:function changeMode(e){this.mode=Re[e.type],this.changeStatus(e.type,e.status),this.mode.prepare(this._editor,e),this.mode.onSetup(e)}
/**
       * 修改当前的标绘状态status
       * @param type       mode模式
       * @param status     编辑状态
       */},{key:"changeStatus",value:function changeStatus(e,t){
//如果是定义过状态的话，就直接使用用户的定义状态
defined(t)?this.status=t:this.status=e===S.DRAW_WALL||e===S.DRAW_POLYGON||e===S.DRAW_POINT||e===S.DRAW_LINE||e===S.DRAW_COMPOSED?Q:e===S.DIRECT_SELECT?Z:te}
/**
       * 返回当前是否在绘制状态
       *
       * @return {boolean}
       */},{key:"isEditing",value:function isEditing(){return this.status===Q&&
// 因为在绘制过程中需要屏蔽双击缩放地图事件，通过状态，
this._map.doubleClickZoom.disable(),this.status===Q}
// onStart(e) {
//   this._disableMapInteract();
//   this.mode.onSetup(this.status, e);
// }
/**
       * 鼠标点击事件
       * @param {OriginEvent}    e    Dom事件
       */},{key:"onClick",value:function onClick(e){this.isEditing()&&this._editor._changeAllFeatureAllowPick(!1),this.mode.onClick(this.status,e)}
/**
       * 鼠标移动事件
       * @param {OriginEvent}    e    Dom事件
       */},{key:"onMove",value:function onMove(e){this.mode.onMouseMove(this.status,e)}
/**
       * 释放按下的鼠标键事件
       */},{key:"onMouseUp",value:function onMouseUp(){this.mode.on}
/**
       * 按下键盘任意键并松开就可以触发onkeyup事件
       * @param {OriginEvent}    e    Dom事件
       */},{key:"onKeyUp",value:function onKeyUp(e){this.mode.onKeyUp(this.status,e)}
/**
       * 右键结束事件
       *
       * @param {OriginEvent}    e    Dom事件
       */},{key:"onContextMenu",value:function onContextMenu(e){this.mode.onStop(this.status,e),this.onEnd(e)}
/**
       * 绘制结束事件
       */},{key:"onEnd",value:function onEnd(){var e;null!==(e=this.mode)&&void 0!==e&&null!==(e=e._feature)&&void 0!==e&&e.isDrawing&&(this.mode._feature.isDrawing=!1),this._editor._changeAllFeatureAllowPick(!0,this._editor.allowPickChangeMap),this.mode=Be,this._enableMapInteract(),this.status=te}
/**
       * 销毁要素编辑类
       */},{key:"destroy",value:function destroy(){var e;this.isEditing()&&(null!=this&&null!==(e=this.mode)&&void 0!==e&&null!==(e=e._feature)&&void 0!==e&&e.id&&(this._editor._history._dataStore.removeFeatureInstanceById(this.mode._feature.id),this.mode.count=0,this.mode._feature.destroy(this._map)));this.mode=Be,this.status=te,this._enableMapInteract()}
/**
       * 禁用地图的交互
       * @private
       */},{key:"_disableMapInteract",value:function _disableMapInteract(){var e=this._map;e.dragPan.disable(),e.dragRotate.disable(),e.doubleClickZoom.disable()}
/**
       * 启用地图的交互
       * @private
       */},{key:"_enableMapInteract",value:function _enableMapInteract(){var e=this._map;e.dragPan.enable(),e.dragRotate.enable(),e.doubleClickZoom.enable()}
/**
       * 编程标绘结束，修改状态
       * @private
       */},{key:"changeState",value:function changeState(){var e;null!==(e=this.mode)&&void 0!==e&&null!==(e=e._feature)&&void 0!==e&&e.isDrawing&&(this.mode._feature.isDrawing=!1),this.mode=Be,this.status=te}
/**
       * 设置编辑绘制类型
       * @param {type}    string   标绘符号类型
       */},{key:"setMode",value:function setMode(e){this.mode=Re[e]}}])}(),He=function(){return _createClass((function FeatureRenderer(e){var t=e.history,i=e.editor,r=e.featureEditor,n=e.map;_classCallCheck(this,FeatureRenderer),this._history=t,this._map=n,this._editor=i,this._featureEditor=r}),[{key:"render",value:function render(){for(var e=this._map,t=this._history.dataStore.getAllFeatureInstances(),i=0;i<t.length;i++)t[i].update(e),t[i].render(e)}
/**
       * 对象销毁
       */},{key:"destroy",value:function destroy(){}}])}(),Ne={
// TRANSLATE_ANIMATION: "translate-animation",
GROWTH_ANIMATION:"growth-animation",
// SCALE_ANIMATION: "scale-animation",
// ROTATE_ANIMATION: "rotate-animation",
// JUMP_ANIMATION: "jump-animation",
OPACITY_ANIMATION:"opacity-animation",
// COLOR_ANIMATION: "color-animation",
// TEXTURE_ANIMATION: "texture-animation",
// EMPTY_ANIMATION: "empty-animation",
// COMPOSED_ANIMATION: "composed-animation",
PATH_ANIMATION:"path-animation",FLICKERANIMATION:"flicker-animation"},Ue=Object.freeze({Linear:Object.freeze({None:function(e){return e},In:function(e){return this.None(e)},Out:function(e){return this.None(e)},InOut:function(e){return this.None(e)}}),Quadratic:Object.freeze({In:function(e){return e*e},Out:function(e){return e*(2-e)},InOut:function(e){return(e*=2)<1?.5*e*e:-.5*(--e*(e-2)-1)}}),Cubic:Object.freeze({In:function(e){return e*e*e},Out:function(e){return--e*e*e+1},InOut:function(e){return(e*=2)<1?.5*e*e*e:.5*((e-=2)*e*e+2)}}),Quartic:Object.freeze({In:function(e){return e*e*e*e},Out:function(e){return 1- --e*e*e*e},InOut:function(e){return(e*=2)<1?.5*e*e*e*e:-.5*((e-=2)*e*e*e-2)}}),Quintic:Object.freeze({In:function(e){return e*e*e*e*e},Out:function(e){return--e*e*e*e*e+1},InOut:function(e){return(e*=2)<1?.5*e*e*e*e*e:.5*((e-=2)*e*e*e*e+2)}}),Sinusoidal:Object.freeze({In:function(e){return 1-Math.sin((1-e)*Math.PI/2)},Out:function(e){return Math.sin(e*Math.PI/2)},InOut:function(e){return.5*(1-Math.sin(Math.PI*(.5-e)))}}),Exponential:Object.freeze({In:function(e){return 0===e?0:Math.pow(1024,e-1)},Out:function(e){return 1===e?1:1-Math.pow(2,-10*e)},InOut:function(e){return 0===e?0:1===e?1:(e*=2)<1?.5*Math.pow(1024,e-1):.5*(2-Math.pow(2,-10*(e-1)))}}),Circular:Object.freeze({In:function(e){return 1-Math.sqrt(1-e*e)},Out:function(e){return Math.sqrt(1- --e*e)},InOut:function(e){return(e*=2)<1?-.5*(Math.sqrt(1-e*e)-1):.5*(Math.sqrt(1-(e-=2)*e)+1)}}),Elastic:Object.freeze({In:function(e){return 0===e?0:1===e?1:-Math.pow(2,10*(e-1))*Math.sin(5*(e-1.1)*Math.PI)},Out:function(e){return 0===e?0:1===e?1:Math.pow(2,-10*e)*Math.sin(5*(e-.1)*Math.PI)+1},InOut:function(e){return 0===e?0:1===e?1:(e*=2)<1?-.5*Math.pow(2,10*(e-1))*Math.sin(5*(e-1.1)*Math.PI):.5*Math.pow(2,-10*(e-1))*Math.sin(5*(e-1.1)*Math.PI)+1}}),Back:Object.freeze({In:function(e){var t=1.70158;return 1===e?1:e*e*((t+1)*e-t)},Out:function(e){var t=1.70158;return 0===e?0:--e*e*((t+1)*e+t)+1},InOut:function(e){var t=2.5949095;return(e*=2)<1?e*e*((t+1)*e-t)*.5:.5*((e-=2)*e*((t+1)*e+t)+2)}}),Bounce:Object.freeze({In:function(e){return 1-Ue.Bounce.Out(1-e)},Out:function(e){return e<1/2.75?7.5625*e*e:e<2/2.75?7.5625*(e-=1.5/2.75)*e+.75:e<2.5/2.75?7.5625*(e-=2.25/2.75)*e+.9375:7.5625*(e-=2.625/2.75)*e+.984375},InOut:function(e){return e<.5?.5*Ue.Bounce.In(2*e):.5*Ue.Bounce.Out(2*e-1)+.5}}),generatePow:function(e){return void 0===e&&(e=4),e=(e=e<Number.EPSILON?Number.EPSILON:e)>1e4?1e4:e,{In:function(t){return Math.pow(t,e)},Out:function(t){return 1-Math.pow(1-t,e)},InOut:function(t){return t<.5?Math.pow(2*t,e)/2:(1-Math.pow(2-2*t,e))/2+.5}}}}),now=function(){return performance.now()},Ge=/** @class */function(){function Group(){this._tweens={},this._tweensAddedDuringUpdate={}}return Group.prototype.getAll=function(){var e=this;return Object.keys(this._tweens).map((function(t){return e._tweens[t]}))},Group.prototype.removeAll=function(){this._tweens={}},Group.prototype.add=function(e){this._tweens[e.getId()]=e,this._tweensAddedDuringUpdate[e.getId()]=e},Group.prototype.remove=function(e){delete this._tweens[e.getId()],delete this._tweensAddedDuringUpdate[e.getId()]},Group.prototype.update=function(e,t){void 0===e&&(e=now()),void 0===t&&(t=!1);var i=Object.keys(this._tweens);if(0===i.length)return!1;
// Tweens are updated in "batches". If you add a new tween during an
// update, then the new tween will be updated in the next batch.
// If you remove a tween during an update, it may or may not be updated.
// However, if the removed tween was added during the current batch,
// then it will not be updated.
for(;i.length>0;){this._tweensAddedDuringUpdate={};for(var r=0;r<i.length;r++){var n=this._tweens[i[r]],o=!t;n&&!1===n.update(e,o)&&!t&&delete this._tweens[i[r]]}i=Object.keys(this._tweensAddedDuringUpdate)}return!0},Group}(),We={Linear:function(e,t){var i=e.length-1,r=i*t,n=Math.floor(r),o=We.Utils.Linear;return t<0?o(e[0],e[1],r):t>1?o(e[i],e[i-1],i-r):o(e[n],e[n+1>i?i:n+1],r-n)},Bezier:function(e,t){for(var i=0,r=e.length-1,n=Math.pow,o=We.Utils.Bernstein,s=0;s<=r;s++)i+=n(1-t,r-s)*n(t,s)*e[s]*o(r,s);return i},CatmullRom:function(e,t){var i=e.length-1,r=i*t,n=Math.floor(r),o=We.Utils.CatmullRom;return e[0]===e[i]?(t<0&&(n=Math.floor(r=i*(1+t))),o(e[(n-1+i)%i],e[n],e[(n+1)%i],e[(n+2)%i],r-n)):t<0?e[0]-(o(e[0],e[0],e[1],e[1],-r)-e[0]):t>1?e[i]-(o(e[i],e[i],e[i-1],e[i-1],r-i)-e[i]):o(e[n?n-1:0],e[n],e[i<n+1?i:n+1],e[i<n+2?i:n+2],r-n)},Utils:{Linear:function(e,t,i){return(t-e)*i+e},Bernstein:function(e,t){var i=We.Utils.Factorial;return i(e)/i(t)/i(e-t)},Factorial:(Me=[1],function(e){var t=1;if(Me[e])return Me[e];for(var i=e;i>1;i--)t*=i;return Me[e]=t,t}),CatmullRom:function(e,t,i,r,n){var o=.5*(i-e),s=.5*(r-t),l=n*n;return(2*t-2*i+o+s)*(n*l)+(-3*t+3*i-2*o-s)*l+o*n+t}}},je=/** @class */function(){function Sequence(){}return Sequence.nextId=function(){return Sequence._nextId++},Sequence._nextId=0,Sequence}(),$e=new Ge,ze=/** @class */function(){function Tween(e,t){void 0===t&&(t=$e),this._object=e,this._group=t,this._isPaused=!1,this._pauseStart=0,this._valuesStart={},this._valuesEnd={},this._valuesStartRepeat={},this._duration=1e3,this._isDynamic=!1,this._initialRepeat=0,this._repeat=0,this._yoyo=!1,this._isPlaying=!1,this._reversed=!1,this._delayTime=0,this._startTime=0,this._easingFunction=Ue.Linear.None,this._interpolationFunction=We.Linear,
// eslint-disable-next-line
this._chainedTweens=[],this._onStartCallbackFired=!1,this._onEveryStartCallbackFired=!1,this._id=je.nextId(),this._isChainStopped=!1,this._propertiesAreSetUp=!1,this._goToEnd=!1}return Tween.prototype.getId=function(){return this._id},Tween.prototype.isPlaying=function(){return this._isPlaying},Tween.prototype.isPaused=function(){return this._isPaused},Tween.prototype.to=function(e,t){if(void 0===t&&(t=1e3),this._isPlaying)throw new Error("Can not call Tween.to() while Tween is already started or paused. Stop the Tween first.");return this._valuesEnd=e,this._propertiesAreSetUp=!1,this._duration=t,this},Tween.prototype.duration=function(e){return void 0===e&&(e=1e3),this._duration=e,this},Tween.prototype.dynamic=function(e){return void 0===e&&(e=!1),this._isDynamic=e,this},Tween.prototype.start=function(e,t){if(void 0===e&&(e=now()),void 0===t&&(t=!1),this._isPlaying)return this;
// eslint-disable-next-line
if(this._group&&this._group.add(this),this._repeat=this._initialRepeat,this._reversed)for(var i in
// If we were reversed (f.e. using the yoyo feature) then we need to
// flip the tween direction back to forward.
this._reversed=!1,this._valuesStartRepeat)this._swapEndStartRepeatValues(i),this._valuesStart[i]=this._valuesStartRepeat[i];if(this._isPlaying=!0,this._isPaused=!1,this._onStartCallbackFired=!1,this._onEveryStartCallbackFired=!1,this._isChainStopped=!1,this._startTime=e,this._startTime+=this._delayTime,!this._propertiesAreSetUp||t){
// If dynamic is not enabled, clone the end values instead of using the passed-in end values.
if(this._propertiesAreSetUp=!0,!this._isDynamic){var r={};for(var n in this._valuesEnd)r[n]=this._valuesEnd[n];this._valuesEnd=r}this._setupProperties(this._object,this._valuesStart,this._valuesEnd,this._valuesStartRepeat,t)}return this},Tween.prototype.startFromCurrentValues=function(e){return this.start(e,!0)},Tween.prototype._setupProperties=function(e,t,i,r,n){for(var o in i){var s=e[o],l=Array.isArray(s),h=l?"array":typeof s,u=!l&&Array.isArray(i[o]);
// If `to()` specifies a property that doesn't exist in the source object,
// we should not set that property in the object
if("undefined"!==h&&"function"!==h){
// Check if an Array was provided as property value
if(u){if(0===(g=i[o]).length)continue;
// Handle an array of relative values.
// Creates a local copy of the Array with the start value at the front
for(var p=[s],c=0,d=g.length;c<d;c+=1){var y=this._handleRelativeValue(s,g[c]);if(isNaN(y)){u=!1,console.warn("Found invalid interpolation list. Skipping.");break}p.push(y)}u&&(
// if (_valuesStart[property] === undefined) { // handle end values only the first time. NOT NEEDED? setupProperties is now guarded by _propertiesAreSetUp.
i[o]=p)}
// handle the deepness of the values
if("object"!==h&&!l||!s||u)
// Save the starting value, but only once unless override is requested.
(void 0===t[o]||n)&&(t[o]=s),l||(
// eslint-disable-next-line
// @ts-ignore FIXME?
t[o]*=1),
// eslint-disable-next-line
// @ts-ignore FIXME?
r[o]=u?i[o].slice().reverse():t[o]||0;else{t[o]=l?[]:{};var f=s;for(var m in f)t[o][m]=f[m];
// TODO? repeat nested values? And yoyo? And array values?
r[o]=l?[]:{};var g=i[o];
// If dynamic is not enabled, clone the end values instead of using the passed-in end values.
if(!this._isDynamic){var v={};for(var m in g)v[m]=g[m];i[o]=g=v}this._setupProperties(f,t[o],g,r[o],n)}}}},Tween.prototype.stop=function(){return this._isChainStopped||(this._isChainStopped=!0,this.stopChainedTweens()),this._isPlaying?(
// eslint-disable-next-line
this._group&&this._group.remove(this),this._isPlaying=!1,this._isPaused=!1,this._onStopCallback&&this._onStopCallback(this._object),this):this},Tween.prototype.end=function(){return this._goToEnd=!0,this.update(1/0),this},Tween.prototype.pause=function(e){return void 0===e&&(e=now()),this._isPaused||!this._isPlaying||(this._isPaused=!0,this._pauseStart=e,
// eslint-disable-next-line
this._group&&this._group.remove(this)),this},Tween.prototype.resume=function(e){return void 0===e&&(e=now()),this._isPaused&&this._isPlaying?(this._isPaused=!1,this._startTime+=e-this._pauseStart,this._pauseStart=0,
// eslint-disable-next-line
this._group&&this._group.add(this),this):this},Tween.prototype.stopChainedTweens=function(){for(var e=0,t=this._chainedTweens.length;e<t;e++)this._chainedTweens[e].stop();return this},Tween.prototype.group=function(e){return void 0===e&&(e=$e),this._group=e,this},Tween.prototype.delay=function(e){return void 0===e&&(e=0),this._delayTime=e,this},Tween.prototype.repeat=function(e){return void 0===e&&(e=0),this._initialRepeat=e,this._repeat=e,this},Tween.prototype.repeatDelay=function(e){return this._repeatDelayTime=e,this},Tween.prototype.yoyo=function(e){return void 0===e&&(e=!1),this._yoyo=e,this},Tween.prototype.easing=function(e){return void 0===e&&(e=Ue.Linear.None),this._easingFunction=e,this},Tween.prototype.interpolation=function(e){return void 0===e&&(e=We.Linear),this._interpolationFunction=e,this},
// eslint-disable-next-line
Tween.prototype.chain=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];return this._chainedTweens=e,this},Tween.prototype.onStart=function(e){return this._onStartCallback=e,this},Tween.prototype.onEveryStart=function(e){return this._onEveryStartCallback=e,this},Tween.prototype.onUpdate=function(e){return this._onUpdateCallback=e,this},Tween.prototype.onRepeat=function(e){return this._onRepeatCallback=e,this},Tween.prototype.onComplete=function(e){return this._onCompleteCallback=e,this},Tween.prototype.onStop=function(e){return this._onStopCallback=e,this},
/**
       * @returns true if the tween is still playing after the update, false
       * otherwise (calling update on a paused tween still returns true because
       * it is still playing, just paused).
       */
Tween.prototype.update=function(e,t){if(void 0===e&&(e=now()),void 0===t&&(t=!0),this._isPaused)return!0;var i,r,n=this._startTime+this._duration;if(!this._goToEnd&&!this._isPlaying){if(e>n)return!1;t&&this.start(e,!0)}if(this._goToEnd=!1,e<this._startTime)return!0;!1===this._onStartCallbackFired&&(this._onStartCallback&&this._onStartCallback(this._object),this._onStartCallbackFired=!0),!1===this._onEveryStartCallbackFired&&(this._onEveryStartCallback&&this._onEveryStartCallback(this._object),this._onEveryStartCallbackFired=!0),r=(e-this._startTime)/this._duration,r=0===this._duration||r>1?1:r;var o=this._easingFunction(r);
// properties transformations
if(this._updateProperties(this._object,this._valuesStart,this._valuesEnd,o),this._onUpdateCallback&&this._onUpdateCallback(this._object,r),1===r){if(this._repeat>0){
// Reassign starting values, restart by making startTime = now
for(i in isFinite(this._repeat)&&this._repeat--,this._valuesStartRepeat)this._yoyo||"string"!=typeof this._valuesEnd[i]||(this._valuesStartRepeat[i]=
// eslint-disable-next-line
// @ts-ignore FIXME?
this._valuesStartRepeat[i]+parseFloat(this._valuesEnd[i])),this._yoyo&&this._swapEndStartRepeatValues(i),this._valuesStart[i]=this._valuesStartRepeat[i];return this._yoyo&&(this._reversed=!this._reversed),void 0!==this._repeatDelayTime?this._startTime=e+this._repeatDelayTime:this._startTime=e+this._delayTime,this._onRepeatCallback&&this._onRepeatCallback(this._object),this._onEveryStartCallbackFired=!1,!0}this._onCompleteCallback&&this._onCompleteCallback(this._object);for(var s=0,l=this._chainedTweens.length;s<l;s++)
// Make the chained tweens start exactly at the time they should,
// even if the `update()` method was called way past the duration of the tween
this._chainedTweens[s].start(this._startTime+this._duration,!1);return this._isPlaying=!1,!1}return!0},Tween.prototype._updateProperties=function(e,t,i,r){for(var n in i)
// Don't update properties that do not exist in the source object
if(void 0!==t[n]){var o=t[n]||0,s=i[n],l=Array.isArray(e[n]),h=Array.isArray(s);!l&&h?e[n]=this._interpolationFunction(s,r):"object"==typeof s&&s?
// eslint-disable-next-line
// @ts-ignore FIXME?
this._updateProperties(e[n],o,s,r):
// Protect against non numeric properties.
"number"==typeof(
// Parses relative end values with start as base (e.g.: +10, -3)
s=this._handleRelativeValue(o,s))&&(
// eslint-disable-next-line
// @ts-ignore FIXME?
e[n]=o+(s-o)*r)}},Tween.prototype._handleRelativeValue=function(e,t){return"string"!=typeof t?t:"+"===t.charAt(0)||"-"===t.charAt(0)?e+parseFloat(t):parseFloat(t)},Tween.prototype._swapEndStartRepeatValues=function(e){var t=this._valuesStartRepeat[e],i=this._valuesEnd[e];this._valuesStartRepeat[e]="string"==typeof i?this._valuesStartRepeat[e]+parseFloat(i):this._valuesEnd[e],this._valuesEnd[e]=t},Tween}(),qe=je.nextId,Ye=$e,Xe=Ye.getAll.bind(Ye),Ke=Ye.removeAll.bind(Ye),Qe=Ye.add.bind(Ye),Ze=Ye.remove.bind(Ye),Je=Ye.update.bind(Ye),et={Easing:Ue,Group:Ge,Interpolation:We,now:now,Sequence:je,nextId:qe,Tween:ze,VERSION:"21.1.1",getAll:Xe,removeAll:Ke,add:Qe,remove:Ze,update:Je},tt=function(){
/**
     *
     * 准备tween插件对象和数据准备
     */
return _createClass((
/**
     *
     * @param options
     * @param {number}  [options.loop=0]                 循环次数
     * @param {symbol}  [options.type=EMPTY_ANIMATION]   动画类型
     * @param {number}  [options.duration=0]             动画时长
     * @param {number}  [options.delay=0]                动画延迟多久播放
     * @param {number}  options.editor                 标绘插件的实例化对象
     * @param {number}    [options.showTime=1]            显示时长
     * @param {number}    [options.hiddenTime=1]          隐藏时长
     * @param {number}    [options.rate=1]             倍速
     * @param {map}     map                            地图实例化对象
     * @param {editor}     editor                      标绘插件实例化插件对象
     */
function Animation(e,t,i){_classCallCheck(this,Animation),this._loop=e.loop||0,this._duration=e.duration||1,this._showTime=e.showTime||1,this._hiddenTime=e.hiddenTime||1,this._rate=e.rate||1,this._duration=this._duration/this._rate,this._showTime=this._showTime/this._rate,this._hiddenTime=e.hiddenTime/this._rate,this._type=Ne.EMPTY_ANIMATION,this._delay=e.delay||0,this._map=t,this._editor=i}),[{key:"prepareTween",value:function prepareTween(){}
/**
       *
       * tween插件播放
       */},{key:"start",value:function start(){var e;null===(e=this.tween)||void 0===e||e.start()}
/**
       *
       * tween插件暂停
       */},{key:"stop",value:function stop(){var e;null===(e=this.tween)||void 0===e||e.stop()}
/**
       *
       * tween插件停止
       */},{key:"pause",value:function pause(){var e;null===(e=this.tween)||void 0===e||e.pause()}
/**
       *
       * tween插件resume
       */},{key:"resume",value:function resume(){var e;null===(e=this.tween)||void 0===e||e.resume()}
/**
       *
       * tween插件的更新
       */},{key:"update",value:function update(){var e;null===(e=this.tween)||void 0===e||e.update()}
/**
       *
       * 动画重置初始状态
       */},{key:"reset",value:function reset(){this.setOpacityZero(this.feature,this.oldStyle),this.changeFinishAnimationAllowPick(this.feature,this.oldStyle)}
/**
       * 获取动画状态
       * @return {symbol}
       */},{key:"status",get:function get(){return this._status}
/**
       * 获取播放进度
       * @return {number}
       */},{key:"getProgress",value:function getProgress(){return 0}
/**
       * 获取播放时长
       * @return {number}
       */},{key:"duration",get:function get(){return 0},set:function set(e){this._duration=e}
/**
       * 获取动画类型
       *
       * @return {symbol}
       */},{key:"type",get:function get(){return this._type},set:function set(e){this._type=e}
/**
       * 设置动画开始前：动画在播放过程中是不是可以选中
       *
       * @param {feature}   feature  标号的feature对象
       * @param {oldStyle}   changeStyle 标号动画开始前的显隐和选中属性和恢复数据属性
       * @param {oldStyle}   oldStyle 保留原始属性
       */},{key:"setStartAnimationAllowPick",value:function setStartAnimationAllowPick(e,t,i){if(t&&t.hasOwnProperty("allowPick"))if(e.children)for(var r=0;r<e.children.length;r++){var n,o=e.children[r],s=null==o||null===(n=o.minemapInstance)||void 0===n?void 0:n.style;s&&s.allowPick!==t.allowPick&&(i.allowPick=s.allowPick,s.allowPick=t.allowPick)}else{var l,h=null==e||null===(l=e.minemapInstance)||void 0===l?void 0:l.style;
// 实际这里面的逻辑就是组合feature的每一个feature的更新
h&&h.allowPick!==t.allowPick&&(i.allowPick=h.allowPick,h.allowPick=t.allowPick)}t&&t.hasOwnProperty("recoverImportData")&&(i.recoverImportData=t.recoverImportData)}
/**
       * 改变标号播放完成后是否可以选中
       *
       * @param {Object}   feature  标号的feature对象
       * @param {Object}   oldStyle 标号动画开始前的显隐和选中属性
       */},{key:"changeFinishAnimationAllowPick",value:function changeFinishAnimationAllowPick(e,t){if(t&&t.hasOwnProperty("allowPick"))
// 这里需要知道本身是不是不可见,如果本身不可见，就不用修改同时记录下来，在播放完成时，依然不可见：比如圆中填充不可见的动画
if(e.children)for(var i=0;i<e.children.length;i++){e.children[i].minemapInstance.style.allowPick=t.allowPick}else
// 实际这里面的逻辑就是组合feature的每一个feature的更新
e.minemapInstance.style.allowPick=t.allowPick}
/**
       * 设置标号播放前不可见：就是设置透明度为0，没有透明度的设置属性不可见
       *
       * @param {feature}   feature  标号的feature对象
       * @param {oldStyle}   oldStyle 标号动画开始前的显隐和选中属性
       * @param {saveStyle}   saveStyle 保存标号动画前的状态：比如透明度
       */},{key:"setOpacityZero",value:function setOpacityZero(e,t,i){if(t&&t.hasOwnProperty("visible")&&!1===t.visible)if(e.children)for(var r=0;r<e.children.length;r++){var n,o=e.children[r],s=null==o||null===(n=o.minemapInstance)||void 0===n?void 0:n.type,l=o.minemapInstance.style;// 组成组成对象标号的每一个feature样式
"lineLayer"===s?(l.hasOwnProperty("lineOpacity")&&(i.lineOpacity=l.lineOpacity),l.hasOwnProperty("strokeOpacity")&&(i.strokeOpacity=l.strokeOpacity),this._map.setPaintProperty(o.minemapInstance.layer.id,"line-opacity",0)):"fillLayer"===s||"extrusionLayer"===s?(l.hasOwnProperty("fillOpacity")&&(i.fillOpacity=l.fillOpacity),this._map.setPaintProperty(o.minemapInstance.layer.id,"fill-opacity",0)):"symbolLayer"===s?(l.hasOwnProperty("opacity")&&(i.opacity=l.opacity),this._map.setPaintProperty(o.minemapInstance.layer.id,"text-opacity",0)):"polylinePrimitive"===s?(l.hasOwnProperty("lineOpacity")&&(i.lineOpacity=l.lineOpacity),l.hasOwnProperty("strokeOpacity")&&(i.strokeOpacity=l.strokeOpacity),o.minemapInstance.primitive._material.uniformMap.opacity=0):"polygonPrimitive"===s?(l.hasOwnProperty("fillOpacity")&&(i.fillOpacity=l.fillOpacity),o.minemapInstance.primitive._material.updateProperty({opacity:0})):"billboard"===s&&(i.opacity=l.opacity,o.minemapInstance.primitive._material.opacity=0)}else{var h,u=null==e||null===(h=e.minemapInstance)||void 0===h?void 0:h.type,p=e.minemapInstance.style;"marker"===u?(i.opacity=p.opacity,e.minemapInstance.marker._element.style.opacity=0):"lineLayer"===u?(p.hasOwnProperty("lineOpacity")&&(i.lineOpacity=p.lineOpacity),p.hasOwnProperty("strokeOpacity")&&(i.strokeOpacity=p.strokeOpacity),this._map.setPaintProperty(e.minemapInstance.layer.id,"line-opacity",0)):"fillLayer"===u||"extrusionLayer"===u?(p.hasOwnProperty("fillOpacity")&&(i.fillOpacity=p.fillOpacity),this._map.setPaintProperty(e.minemapInstance.layer.id,"fill-opacity",0)):"symbolLayer"===u?(p.hasOwnProperty("opacity")&&(i.opacity=p.opacity),this._map.setPaintProperty(e.minemapInstance.layer.id,"text-opacity",0)):"polylinePrimitive"===u?(p.hasOwnProperty("lineOpacity")&&(i.lineOpacity=p.lineOpacity),p.hasOwnProperty("strokeOpacity")&&(i.strokeOpacity=p.strokeOpacity),e.minemapInstance.primitive._material.uniformMap.opacity=0):"polygonPrimitive"===u?(p.hasOwnProperty("fillOpacity")&&(i.fillOpacity=p.fillOpacity),e.minemapInstance.primitive._material.updateTexture({opacity:0})):"wallPrimitive"===u?(i.fillOpacity=p.fillOpacity,e.minemapInstance.primitive._material.updateProperty({opacity:0}),i.strokeOpacity=p.strokeOpacity,e.minemapInstance.outlinePrimitive._material.updateProperty({opacity:0})):"gltf"===u?(i.show=p.pointVisible,e.minemapInstance.sceneComponent.visibility="none"):"billboard"===u&&(i.opacity=p.opacity,e.minemapInstance.primitive._material.opacity=0)}}
/**
       * 改变标号在动画开始播放时：改回原来的透明度
       *
       * @param {feature}   feature  标号的feature对象
       * @param {saveStyle}  saveStyle 动画开始前保存的状态对象：比如可见性
       */},{key:"setOpacityOriginal",value:function setOpacityOriginal(e,t){if(e.children)for(var i=0;i<e.children.length;i++){var r,n=e.children[i],o=null==n||null===(r=n.minemapInstance)||void 0===r?void 0:r.type;"lineLayer"===o?(t.hasOwnProperty("lineOpacity")&&this._map.setPaintProperty(n.minemapInstance.layer.id,"line-opacity",t.lineOpacity),t.hasOwnProperty("strokeOpacity")&&this._map.setPaintProperty(n.minemapInstance.layer.id,"line-opacity",t.strokeOpacity)):"fillLayer"===o||"extrusionLayer"===o?t.hasOwnProperty("fillOpacity")&&this._map.setPaintProperty(n.minemapInstance.layer.id,"fill-opacity",t.fillOpacity):"symbolLayer"===o?t.hasOwnProperty("opacity")&&this._map.setPaintProperty(n.minemapInstance.layer.id,"text-opacity",t.opacity):"polylinePrimitive"===o?(t.hasOwnProperty("lineOpacity")&&(n.minemapInstance.primitive._material.uniformMap.opacity=t.lineOpacity),t.hasOwnProperty("strokeOpacity")&&(n.minemapInstance.primitive._material.uniformMap.opacity=t.strokeOpacity)):"polygonPrimitive"===o?t.hasOwnProperty("fillOpacity")&&n.minemapInstance.primitive._material.updateProperty({opacity:t.fillOpacity}):"billboard"===o&&t.hasOwnProperty("opacity")&&(n.minemapInstance.primitive._material.opacity=t.opacity)}else{var s,l=null==e||null===(s=e.minemapInstance)||void 0===s?void 0:s.type;"marker"===l?t.hasOwnProperty("opacity")&&(e.minemapInstance.marker._element.style.opacity=t.opacity):"lineLayer"===l?(t.hasOwnProperty("lineOpacity")&&this._map.setPaintProperty(e.minemapInstance.layer.id,"line-opacity",t.lineOpacity),t.hasOwnProperty("strokeOpacity")&&this._map.setPaintProperty(e.minemapInstance.layer.id,"line-opacity",t.strokeOpacity)):"fillLayer"===l||"extrusionLayer"===l?t.hasOwnProperty("fillOpacity")&&this._map.setPaintProperty(e.minemapInstance.layer.id,"fill-opacity",t.fillOpacity):"symbolLayer"===l?t.hasOwnProperty("opacity")&&this._map.setPaintProperty(e.minemapInstance.layer.id,"text-opacity",t.opacity):"polylinePrimitive"===l?(t.hasOwnProperty("lineOpacity")&&(e.minemapInstance.primitive._material.uniformMap.opacity=t.lineOpacity),t.hasOwnProperty("strokeOpacity")&&(e.minemapInstance.primitive._material.uniformMap.opacity=t.strokeOpacity)):"polygonPrimitive"===l?t.hasOwnProperty("fillOpacity")&&e.minemapInstance.primitive._material.updateTexture({opacity:t.fillOpacity}):"wallPrimitive"===l?(t.hasOwnProperty("fillOpacity")&&e.minemapInstance.primitive._material.updateProperty({opacity:t.fillOpacity}),t.hasOwnProperty("strokeOpacity")&&e.minemapInstance.outlinePrimitive._material.updateProperty({opacity:t.strokeOpacity})):"gltf"===l?t.hasOwnProperty("show")&&(e.minemapInstance.sceneComponent.visibility=t.show?"visible":"none"):"billboard"===l&&t.hasOwnProperty("opacity")&&(e.minemapInstance.primitive._material.opacity=t.opacity)}}}])}(),it=function(e){function GrowthAnimation(e){var t,i=e.params,r=e.feature,n=e.map,o=e.editor,s=e.changeStyle;return _classCallCheck(this,GrowthAnimation),(t=_callSuper(this,GrowthAnimation,[i,n,o])).feature=r,t.positions=clone$1(r.getData()),// 克隆数据是因为需要原始数据进行数据处理
t._type=Ne.GROWTH_ANIMATION,t.tween=null,
// this.callback = CompleteCallback;
t.prepareTween(r),t.oldStyle={},t.setOpacityZero(r,s,t.oldStyle),t.setStartAnimationAllowPick(r,s,t.oldStyle),t}
/**
     * 获取tween对象
     * @return {Object} tween   返回tween对象
     */return _inherits(GrowthAnimation,e),_createClass(GrowthAnimation,[{key:"prepareTween",value:function prepareTween(){var e=this;return this.tween=new et.Tween({id:0}).to({id:1},1e3*this._duration).onStart((function(){})).onUpdate((function(){
// 在延迟时间后，才开始更新：所以当前的时间就是延迟后的时间,延期后的时间就是开始时间
e.tween._delayTime=0;// 这部分代码相当于改变tween源码逻辑，在重复动画中，将延迟时间强制改为0
var t,i,r=e.tween._object.id,n=e.positions.controlPoints;
// 根据类型，判断需要走线生长还是面生长
if(0!==r){switch(e.feature.identificationCode.subType){case"circle":case"ellipse":case"lune":case"sector":case"curvedSurface":case"polygon":case"rectangle":case"freehandPolygon":case"gatheringPlace":case"parallelogram":case"regularPolygon":case"trapezoid":
//TODO 这里生长动画需要考虑编辑状态和modifyPoints
t=function getPolygonPointsByRatio(e,t){for(var i=e.length,r=0,n=0,o=0,s=0;s<i;s++)r+=e[s][0],n+=e[s][1],o+=e[s][2];for(var l=[r/i,n/i,o/i],h=[],u=0;u<i;u++){var p=getLinePointsByRatio([l,e[u]],t);
// 默认第一个点是中心点，不需要
h.push(p[1])}return h}(n,r),(i=e.feature.getData()).controlPoints=t,e.feature.setData(i,e._map,e._editor);break;case"polyline":case"freehandLine":case"curveArrow":case"fineArrow":case"fineStraightArrow":case"assaultDirection":case"swallowTailSquadCombat":case"squadCombat":case"parallelLine":case"curve":t=getLinePointsByRatio(n,r),(
// 一种是直接通过控制点实现，另外一种是更新数据，所以为了流程，这里没写其他类型判断
i=e.feature.getData()).controlPoints=t,e.feature.setData(i,e._map,e._editor);break;case"arc":if(t=getLinePointsByRatio(getArcFitPoints(n,e._map)[0].points,r),e.feature.minemapInstance.layer){var o=lineString(t),s=e._map.getLayer(e.feature.minemapInstance.layer.id).source;
// 组成对应的更新数据结构
e._map.getSource(s).setData(o)}else if(e.feature.minemapInstance.primitive){for(var l,h=[],u=0;u<t.length;u++)h.push.apply(h,_toConsumableArray(t[u]));l="project_to_ground"===e.feature.minemapInstance.style.displayMode,e.feature.minemapInstance.primitive._geometry.setData({positions:minemap.Math.Vector3.fromDegreesArrayHeights(h),width:e.feature.minemapInstance.style.width,adaptTerrain:l})}break;case"pincerArrow":if(
// 这里需要判断是3个控制点还是4个控制点
i=e.feature.getData(),3===n.length){var p=getLinePointsByRatio([n[1],n[2]],r);i.controlPoints[2]=p[1],e.feature.setData(i,e._map,e._editor)}else if(4===n.length){var c=getLinePointsByRatio([n[0],n[3]],r),d=getLinePointsByRatio([n[1],n[2]],r);i.controlPoints[2]=d[1],i.controlPoints[3]=c[1],e.feature.setData(i,e._map,e._editor)}break;case"attackDirection":case"swallowTailAttackDirection":i=e.feature.getData();
// 克隆一份数据，不能修改points原始数据
for(var y=middlePoint(n[0],n[1]),f=[],m=0
// 因为vector的问题，需要转成数组
;m<n.length;m++)f.push([n[m][0],n[m][1],n[m][2]]);f.splice(0,2,y);var g=getLinePointsByRatio(f,r);g.splice(0,1,n[0],n[1]),i.controlPoints=g,e.feature.setData(i,e._map,e._editor);break;case"simple":"wall"===e.feature.identificationCode.type&&(t=getLinePointsByRatio(n,r),(
// 一种是直接通过控制点实现，另外一种是更新数据，所以为了流程，这里没写其他类型判断
i=e.feature.getData()).controlPoints=t,e.feature.setData(i,e._map,e._editor))}
// 还原play设置的不可见透明度
if(e.setOpacityOriginal(e.feature,e.oldStyle),e.oldStyle.recoverImportData){var v,P=null===(v=e.feature)||void 0===v||null===(v=v.identificationCode)||void 0===v?void 0:v.id,_=e._editor.importDataVisible.get(P);_&&e._editor.updateSelectedFeatureStyle(_,e.feature)}}})).onComplete((function(){
// 看看效果，如果结束效果不对：为了修复算法问题，结束的时候feature重绘。
e.changeFinishAnimationAllowPick(e.feature,e.oldStyle),e.feature.setData(e.positions,e._map)})).repeat(this._loop).delay(1e3*this._delay),this}
// 重置
},{key:"reset",value:function reset(){_superPropGet(GrowthAnimation,"reset",this,3)([]);var e=this.positions;this.feature.setData(e,this._map,this._editor)}}])}(tt),rt=function(e){function GradientOpacityAnimation(e){var t,i=e.params,r=e.feature,n=e.map,o=e.changeStyle,s=e.editor;return _classCallCheck(this,GradientOpacityAnimation),(t=_callSuper(this,GradientOpacityAnimation,[i,n,s])).feature=r,t.opacity=1,t.strokeOpacity=1,t.fillOpacity=1,t.lineOpacity=1,
// 当前有的透明度，都会做一个透明度渐变，比如边框线和填充两种
t.getOpacity(),t._type=Ne.OPACITY_ANIMATION,t.tween=null,
// this.callback = CompleteCallback;
t.prepareTween(r),t.oldStyle={},t.setOpacityZero(r,o,t.oldStyle),t.setStartAnimationAllowPick(r,o,t.oldStyle),t}
/**
     * 准备tween对象
     * @param {feature} feature  标号的feature
     * @return {Object} tween   返回tween对象
     */return _inherits(GradientOpacityAnimation,e),_createClass(GradientOpacityAnimation,[{key:"prepareTween",value:function prepareTween(){var e=this;return this.tween=new et.Tween({id:0}).to({id:1},1e3*this._duration).onStart((function(){})).onUpdate((function(){
// 在延迟时间后，才开始更新：所以当前的时间就是延迟后的时间,延期后的时间就是开始时间
e.tween._delayTime=0;// 这部分代码相当于改变tween源码逻辑，在重复动画中，将延迟时间强制改为0
var t=e.tween._object.id,i=t*e.opacity,r=t*e.strokeOpacity,n=t*e.lineOpacity,o=t*e.fillOpacity;// 边框线需要更新到的透明度
// 根据类型，判断需要走线生长还是面生长
switch(e.feature.identificationCode.subType){case"simple":if(e.feature.minemapInstance.marker&&(e.feature.minemapInstance.marker._element.style.opacity=i,e.oldStyle.recoverImportData)){var s,l=null===(s=e.feature)||void 0===s||null===(s=s.identificationCode)||void 0===s?void 0:s.id,h=e._editor.importDataVisible.get(l);h&&e._editor.updateSelectedFeatureStyle(h,e.feature)}if("symbolLayer"===e.feature.minemapInstance.type&&(
// symbol
e._map.setPaintProperty(e.feature.minemapInstance.layer.id,"text-opacity",i),e.oldStyle.recoverImportData)){var u,p=null===(u=e.feature)||void 0===u||null===(u=u.identificationCode)||void 0===u?void 0:u.id,c=e._editor.importDataVisible.get(p);c&&e._editor.updateSelectedFeatureStyle(c,e.feature)}if("billboard"===e.feature.minemapInstance.type&&(
// billboard
e.feature.minemapInstance.primitive._material.opacity=i,e.oldStyle.recoverImportData)){var d,y=null===(d=e.feature)||void 0===d||null===(d=d.identificationCode)||void 0===d?void 0:d.id,f=e._editor.importDataVisible.get(y);f&&e._editor.updateSelectedFeatureStyle(f,e.feature)}if("wallPrimitive"===e.feature.minemapInstance.type&&(
// wall
e.setOpacity(i,n,r,o),e.oldStyle.recoverImportData)){var m,g=null===(m=e.feature)||void 0===m||null===(m=m.identificationCode)||void 0===m?void 0:m.id,v=e._editor.importDataVisible.get(g);for(var P in v)"fillVisible"===P?(e.feature.minemapInstance.style.fillVisible=v[P],e.feature.minemapInstance.primitive.show=v[P]):"strokeVisible"===P&&(e.feature.minemapInstance.style.strokeVisible=v[P],e.feature.minemapInstance.outlinePrimitive.show=v[P])}
// layer存在闪的问题，因为setLayoutProperty和setPaintProperty都会触发子线程，无固定顺序返回，所以可能会闪
break;case"circle":case"polygon":case"rectangle":case"assaultDirection":case"attackDirection":case"curveArrow":case"curvedSurface":case"ellipse":case"gatheringPlace":case"polyline":case"arc":case"curve":case"fineArrow":case"fineStraightArrow":case"freehandLine":case"freehandPolygon":case"leaderText":case"lune":case"pincerArrow":case"sector":case"squadCombat":case"swallowTailAttackDirection":case"swallowTailSquadCombat":case"parallelLine":case"parallelogram":case"regularPolygon":case"trapezoid":
// 需要将数据的visible属性复原
if(e.setOpacity(i,n,r,o),e.oldStyle.recoverImportData){var _,w=null===(_=e.feature)||void 0===_||null===(_=_.identificationCode)||void 0===_?void 0:_.id,T=e._editor.importDataVisible.get(w);T&&e._editor.updateSelectedFeatureStyle(T,e.feature)}}})).onComplete((function(){e.changeFinishAnimationAllowPick(e.feature,e.oldStyle)})).repeat(this._loop).delay(1e3*this._delay),this}
/**
       * 获取标号每个组成部分的透明度
       */},{key:"getOpacity",value:function getOpacity(){
// 这里可以做一个填充和边框不同的透明度的渐变，因为想在重绘过程中，style改变，进而导致opacity的改变
if(this.feature.children)for(var e=0;e<this.feature.children.length;e++){var t=this.feature.children[e],i=t.minemapInstance.type,r=t.minemapInstance.style;t.minemapInstance.layer?
// 判断线面，同时区分线和边框线
"lineLayer"===i?defined(r.strokeOpacity)?this.strokeOpacity=r.strokeOpacity:defined(r.lineOpacity)&&(this.lineOpacity=clone$1(r.lineOpacity)):"fillLayer"===i||"extrusinLayer"===i?this.fillOpacity=clone$1(r.fillOpacity):"symbolLayer"===i&&(this.opacity=clone$1(r.opacity)):t.minemapInstance.primitive&&("polylinePrimitive"===i?defined(r.strokeOpacity)?this.strokeOpacity=clone$1(r.strokeOpacity):defined(r.lineOpacity)&&(this.lineOpacity=clone$1(r.lineOpacity)):"polygonPrimitive"===i?this.fillOpacity=clone$1(r.fillOpacity):"billboard"===i&&(this.opacity=clone$1(r.opacity)))}else if(this.feature.minemapInstance){
// 暂时简单处理，复杂的在处理细分
var n=this.feature.minemapInstance.style;this.feature.minemapInstance.layer?
// 需要知道线还是面图层
defined(n.fillOpacity)?
// 面
this.fillOpacity=clone$1(n.fillOpacity):defined(n.lineOpacity)?
// 线
this.lineOpacity=clone$1(n.lineOpacity):n.opacity&&(
// 线
this.opacity=clone$1(n.opacity)):this.feature.minemapInstance.marker?
// 设置dom原始的透明度
this.opacity=clone$1(n.opacity):this.feature.minemapInstance.primitive&&(defined(n.fillOpacity)?(
// 面
this.fillOpacity=clone$1(n.fillOpacity),"wallPrimitive"===this.feature.minemapInstance.type&&(this.strokeOpacity=clone$1(n.strokeOpacity))):defined(n.lineOpacity)?
// 线
this.lineOpacity=clone$1(n.lineOpacity):defined(n.opacity)&&(this.opacity=clone$1(n.opacity)))}}
/**
       * 设置标号对应的组成部分透明度
       * @param {boolean}               opacity          组成标号的点透明度
       * @param {boolean}               lineOpacity      组成标号的线透明度
       * @param {boolean}               strokeOpacity    组成标号的边框线透明度
       * @param {boolean}               fillOpacity      组成标号的填充面透明度
       */},{key:"setOpacity",value:function setOpacity(e,t,i,r){
// 这里可以做一个填充和边框不同的透明度的渐变，因为想在重绘过程中，style改变，进而导致opacity的改变
if(this.feature.children)for(var n=0;n<this.feature.children.length;n++){var o,s,l=this.feature.children[n],h=null==l||null===(o=l.minemapInstance)||void 0===o?void 0:o.type,u=null==l||null===(s=l.minemapInstance)||void 0===s?void 0:s.style;l.minemapInstance.layer?
// 判断线面，同时区分线和边框线
"lineLayer"===h?defined(u.strokeOpacity)?this._map.setPaintProperty(l.minemapInstance.layer.id,"line-opacity",i):defined(u.lineOpacity)&&this._map.setPaintProperty(l.minemapInstance.layer.id,"line-opacity",t):"fillLayer"===h||"extrusionLayer"===h?this._map.setPaintProperty(l.minemapInstance.layer.id,"fill-opacity",r):"symbolLayer"===h&&this._map.setPaintProperty(l.minemapInstance.layer.id,"text-opacity",e):l.minemapInstance.primitive&&("polylinePrimitive"===h?defined(u.strokeOpacity)?l.minemapInstance.primitive._material.uniformMap.opacity=i:defined(u.lineOpacity)&&(l.minemapInstance.primitive._material.uniformMap.opacity=t):"polygonPrimitive"===h?l.minemapInstance.primitive._material.updateProperty({opacity:r}):"billboard"===h&&(l.minemapInstance.primitive._material.opacity=e))}else if(this.feature.minemapInstance){
// 暂时简单处理，复杂的在处理细分
var p=this.feature.minemapInstance.type,c=this.feature.minemapInstance.style;this.feature.minemapInstance.layer?
// 需要知道线还是面图层
"lineLayer"===p?defined(c.strokeOpacity)?this._map.setPaintProperty(this.feature.minemapInstance.layer.id,"line-opacity",i):defined(c.lineOpacity)&&this._map.setPaintProperty(this.feature.minemapInstance.layer.id,"line-opacity",t):"fillLayer"===p?this._map.setPaintProperty(this.feature.minemapInstance.layer.id,"fill-opacity",r):"symbolLayer"===p&&this._map.setPaintProperty(this.feature.minemapInstance.layer.id,"text-opacity",e):this.feature.minemapInstance.marker?
// 设置dom原始的透明度
this.opacity=c.opacity:this.feature.minemapInstance.primitive&&("polylinePrimitive"===p?defined(c.strokeOpacity)?this.feature.minemapInstance.primitive._material.uniformMap.opacity=i:defined(c.lineOpacity)&&(this.feature.minemapInstance.primitive._material.uniformMap.opacity=t):"polygonPrimitive"===p?this.feature.minemapInstance.primitive._material.updateTexture({opacity:r}):"billboard"===p?this.feature.minemapInstance.primitive._material.opacity=e:"wallPrimitive"===p&&(this.feature.minemapInstance.primitive._material.updateProperty({opacity:r}),this.feature.minemapInstance.outlinePrimitive._material.updateProperty({opacity:i})))}}
// 重置
},{key:"reset",value:function reset(){_superPropGet(GradientOpacityAnimation,"reset",this,3)([]),this.setOpacity(this.opacity,this.lineOpacity,this.strokeOpacity,this.fillOpacity)}}])}(tt),nt=function(e){
//TODO 一个gltf多段路径动画
function PathAnimation(e){var t,i=e.params,r=e.feature,n=e.map,o=e.changeStyle,s=e.editor;return _classCallCheck(this,PathAnimation),(t=_callSuper(this,PathAnimation,[i,n,s])).feature=r,t.modelMatrix=null,t.minemapAnimationManager=null,t.setAnimationContext(r,n,i),t._type=Ne.PATH_ANIMATION,t.tween=null,t.prepareTween(r,n,i),t.oldStyle={},t.setOpacityZero(r,o,t.oldStyle),t.setStartAnimationAllowPick(r,o,t.oldStyle),t}
// 开始播放
return _inherits(PathAnimation,e),_createClass(PathAnimation,[{key:"start",value:function start(){var e,t=this.feature.getData(),i=this.feature.minemapInstance.style,r=minemap.Transforms.cartographicToFixedFrame(new minemap.Math.Vector3(t.controlPoints[0][0],t.controlPoints[0][1],t.controlPoints[0][2])),n=new minemap.Math.Matrix4;// 平移矩阵
n[12]=i.gltfTranslation[0],n[13]=i.gltfTranslation[1],"project_to_ground"===i.displayMode?n[14]=0:n[14]=i.gltfTranslation[2];
// 这里先进行YZ翻转，只有这样引擎的路径动画的方向才是正确的，所以有了旋转90，-90,0
var o=new minemap.Math.Matrix4;// 旋转矩阵
o.rotateX(90*Math.PI/180),o.rotateY(-90*Math.PI/180),o.rotateZ(0*Math.PI/180);
// 这个是旋转，X、Y、Z轴
var s=new minemap.Math.Matrix4;// 旋转矩阵
s.rotateX(i.gltfRotation[0]*Math.PI/180),s.rotateY(i.gltfRotation[1]*Math.PI/180),s.rotateZ(i.gltfRotation[2]*Math.PI/180);var l=new minemap.Math.Matrix4;// 缩放矩阵
l.scale([i.gltfScale[0],i.gltfScale[1],i.gltfScale[2]]),r.multiplyRight(n).multiplyRight(o).multiplyRight(s).multiplyRight(l),this.modelMatrix=r,this.feature.minemapInstance.sceneComponent.rotation=[90,-90,0],null===(e=this.tween)||void 0===e||e.start()}
/**
       * 设置gltf动画的
       * @param {Object} feature  标号的feature
       * @return {Object} tween   返回tween对象
       */},{key:"setAnimationContext",value:function setAnimationContext(e,t,i){
// 判断次数问题，因为引擎的gltf动画只是支持repeat、once、 none
if(i.cameraFollow)if(this._map.trackingOptions)this._map.trackingOptions.trackingModel=e.minemapInstance.sceneComponent.id,this._map.trackingOptions.trackingMode=minemap.AnimationTrackingMode.FOLLOW,this._map.trackingOptions.trackingEffect=minemap.AnimationTrackingEffects.STABLE,this._map.trackingOptions.onset.pitch=i.pitch||0,this._map.trackingOptions.onset.distance=i.distance||1e3,this._map.trackingOptions.onset.bearing=i.bearing||0;else{var r={trackingModel:e.minemapInstance.sceneComponent.id,
// 动画跟踪模型id
trackingMode:minemap.AnimationTrackingMode.FOLLOW,
// FREE,FOLLOW,LOCK
trackingEffect:minemap.AnimationTrackingEffects.STABLE,
// STABLE,PRECISE, MEDIUM
onset:{pitch:i.pitch||0,distance:i.distance||1e3,bearing:i.bearing||0}};this._map.trackingOptions=r}var n=this._loop;if(0===n)n="once";else{if(n!==1/0)return void console.error("gltf动画只有一次和无线循环");n="repeat"}var o=(new Date).getTime(),s=new Date(o).toISOString(),l=new Date(o+1e3*this._duration).toISOString(),h={document:"Animation",contents:[{id:e.minemapInstance.sceneComponent.id,type:"model",reference:"ellipsoid",positions:i.positions,times:{start:s,end:l},loop:n,
//repeat、once、 none
autoPlay:!1}]};this.minemapAnimationManager=t.animationManager.add(h)}
/**
       * 获取tween对象
       * @param {Object} feature  标号的feature
       * @return {Object} tween   返回tween对象
       */},{key:"prepareTween",value:function prepareTween(e,t,i){var r=this;return this.tween=new et.Tween({id:0}).to({id:10},1e3*this._duration).onStart((function(){
//通过id获取动画对象
r.minemapAnimationManager.then((function(e){e.forEach((function(e){e.play()}))}))})).onUpdate((function(){if(
// 在延迟时间后，才开始更新：所以当前的时间就是延迟后的时间,延期后的时间就是开始时间
r.tween._delayTime=0,// 这部分代码相当于改变tween源码逻辑，在重复动画中，将延迟时间强制改为0
r.minemapAnimationManager.then((function(e){e.forEach((function(e){e._play||e.play()}))})),r.oldStyle.recoverImportData){var e,t=null===(e=r.feature)||void 0===e||null===(e=e.identificationCode)||void 0===e?void 0:e.id,i=r._editor.importDataVisible.get(t);i&&r._editor.updateSelectedFeatureStyle(i,r.feature)}else r.setOpacityOriginal(r.feature,r.oldStyle)})).onComplete((function(){
// 在这里重新播放
r.minemapAnimationManager.then((function(e){e.forEach((function(e){if(r._map.animationManager.remove(e),r.changeFinishAnimationAllowPick(r.feature,r.oldStyle),i.stopStartPosition)r.feature.minemapInstance.sceneComponent.setMatrix(r.modelMatrix),r.feature.minemapInstance.sceneComponent.updateMatrixWorld(!0);else{
// 引擎计算的动画结束位置点,同时考虑其他状态比如旋转角度
var t=r.feature.minemapInstance.sceneComponent.position,n=minemap.Transforms.cartesian3ToCartographic(t);r.feature.getData().controlPoints=[n]}}))}))})).delay(1e3*this._delay),this._loop===1/0?this.tween.repeat(1/0):this.tween.repeat(0),this}
// 暂停
},{key:"pause",value:function pause(){_superPropGet(PathAnimation,"pause",this,3)([]),this.minemapAnimationManager.then((function(e){e.forEach((function(e){e._root&&e.pause()}))}))}
// 复位,引擎的复位直接播放了，需要自己实现
},{key:"reset",value:function reset(){var e=this;_superPropGet(PathAnimation,"reset",this,3)([]),this.minemapAnimationManager.then((function(t){t.forEach((function(t){e._map.animationManager.remove(t),e.feature.minemapInstance&&(e.feature.minemapInstance.sceneComponent.setMatrix(e.modelMatrix),e.feature.minemapInstance.sceneComponent.updateMatrixWorld(!0))}))})),this.feature.minemapInstance&&(this.feature.minemapInstance.sceneComponent.setMatrix(this.modelMatrix),this.feature.minemapInstance.sceneComponent.updateMatrixWorld(!0))}}])}(tt),ot=function(e){function FlickerAnimation(e){var t,i=e.params,r=e.feature,n=e.map,o=e.changeStyle,s=e.editor;return _classCallCheck(this,FlickerAnimation),(t=_callSuper(this,FlickerAnimation,[i,n,s])).feature=r,t.pointVisible=null,t.lineVisible=null,t.strokeVisible=null,t.fillVisible=null,t.getVisible(o),t._type=Ne.FLICKERANIMATION,t.tween=null,
// this.callback = CompleteCallback;
t.prepareTween(r),t.oldStyle={},t.setOpacityZero(r,o,t.oldStyle),t.setStartAnimationAllowPick(r,o,t.oldStyle),
// 一个周期的时间
t.onePeriod=t._showTime+t._hiddenTime,
// 动画时长内播放的次数
t.frequency=t._duration/t.onePeriod,t.hiddenRatio=t._hiddenTime/t.onePeriod,t}
/**
     * 准备tween对象
     * @return {tween} tween   返回tween对象
     */return _inherits(FlickerAnimation,e),_createClass(FlickerAnimation,[{key:"prepareTween",value:function prepareTween(){var e=this;return this.tween=new et.Tween({id:0}).to({id:1},1e3*this._duration).onStart((function(){})).onUpdate((function(){// 这部分代码相当于改变tween源码逻辑，在重复动画中，将延迟时间强制改为0
var t,i,r,n,o;
// 这里的情况就是设置的隐藏时长大于总时长
if(
// 在延迟时间后，才开始更新：所以当前的时间就是延迟后的时间,延期后的时间就是开始时间
e.tween._delayTime=0,e._hiddenTime>e._duration)o=!1;else{
// this.tween._object.id // 这个就是上面的id,从0到1，就是当前的百分比
var s=e.tween._object.id/(1/e.frequency);
// 大于1，标注着要开始进入第二次显示，所以需要转换成小数
o=!((s-=Math.floor(s))<=e.hiddenRatio)}switch(o?(defined(e.pointVisible)&&(t=e.pointVisible),defined(e.strokeVisible)&&(i=e.strokeVisible),defined(e.lineVisible)&&(r=e.lineVisible),defined(e.fillVisible)&&(n=e.fillVisible),e.setOpacityOriginal(e.feature,e.oldStyle)):(defined(e.pointVisible)&&(t=!e.pointVisible),defined(e.strokeVisible)&&(i=!e.strokeVisible),defined(e.lineVisible)&&(r=!e.lineVisible),defined(e.fillVisible)&&(n=!e.fillVisible)),e.feature.identificationCode.subType){case"simple":case"circle":case"polygon":case"rectangle":case"assaultDirection":case"attackDirection":case"curveArrow":case"curvedSurface":case"ellipse":case"gatheringPlace":case"polyline":case"arc":case"curve":case"fineArrow":case"fineStraightArrow":case"freehandLine":case"freehandPolygon":case"leaderText":case"lune":case"pincerArrow":case"sector":case"squadCombat":case"swallowTailAttackDirection":case"swallowTailSquadCombat":case"parallelLine":case"parallelogram":case"regularPolygon":case"trapezoid":e.setVisible(t,r,i,n)}})).onComplete((function(){if(e.changeFinishAnimationAllowPick(e.feature,e.oldStyle),e.setVisible(e.pointVisible,e.lineVisible,e.strokeVisible,e.fillVisible),e.oldStyle.recoverImportData){var t,i=null===(t=e.feature)||void 0===t||null===(t=t.identificationCode)||void 0===t?void 0:t.id,r=e._editor.importDataVisible.get(i);r&&e._editor.updateSelectedFeatureStyle(r,e.feature)}})).repeat(this._loop).delay(1e3*this._delay),this}
/**
       * 获取标号每个组成部分是否可见
       */},{key:"getVisible",value:function getVisible(e){if(null!=e&&e.recoverImportData){var t,i=null===(t=this.feature)||void 0===t||null===(t=t.identificationCode)||void 0===t?void 0:t.id,r=this._editor.importDataVisible.get(i);if(r){for(var n in r)this[n]=r[n];
// 存粹还原visible属性到feature上，不进行更新，
if(this.feature.children)for(var o=0;o<this.feature.children.length;o++){var s=this.feature.children[o],l=s.minemapInstance.type,h=s.minemapInstance.style;s.minemapInstance.layer?
// 判断线面，同时区分线和边框线
"lineLayer"===l?h.hasOwnProperty("strokeVisible")&&this.strokeVisible?h.strokeVisible=this.strokeVisible:h.hasOwnProperty("lineVisible")&&this.lineVisible&&(h.lineVisible=this.lineVisible):"fillLayer"===l||"extrusinLayer"===l?h.hasOwnProperty("fillVisible")&&this.fillVisible&&(h.fillVisible=this.fillVisible):"symbolLayer"===l&&h.hasOwnProperty("pointVisible")&&this.pointVisible&&(h.pointVisible=this.pointVisible):s.minemapInstance.primitive&&("polylinePrimitive"===l?h.hasOwnProperty("strokeVisible")&&this.strokeVisible?h.strokeVisible=this.strokeVisible:h.hasOwnProperty("lineVisible")&&this.lineVisible&&(h.lineVisible=this.lineVisible):"polygonPrimitive"===l?h.hasOwnProperty("fillVisible")&&this.fillVisible&&(h.fillVisible=this.fillVisible):"billboard"===l&&h.hasOwnProperty("pointVisible")&&this.pointVisible&&(h.pointVisible=this.pointVisible))}else if(this.feature.minemapInstance){
// 暂时简单处理，复杂的在处理细分
var u=this.feature.minemapInstance.style;this.feature.minemapInstance.layer?
// 需要知道线还是面图层
u.hasOwnProperty("fillVisible")&&this.fillVisible?
// 面
u.fillVisible=this.fillVisible:u.hasOwnProperty("lineVisible")&&this.lineVisible?
// 线
u.lineVisible=this.lineVisible:u.hasOwnProperty("pointVisible")&&this.pointVisible&&(
// 点
u.pointVisible=this.pointVisible):this.feature.minemapInstance.marker&&this.pointVisible?
// 设置dom原始的透明度
u.pointVisible=this.pointVisible:this.feature.minemapInstance.primitive?u.hasOwnProperty("fillVisible")&&this.fillVisible?(
// 面
u.fillVisible=this.fillVisible,"wallPrimitive"===this.feature.minemapInstance.type&&u.hasOwnProperty("strokeVisible")&&this.strokeVisible&&(u.strokeVisible=this.strokeVisible)):u.hasOwnProperty("lineVisible")&&this.lineVisible?
// 线
u.lineVisible=this.lineVisible:u.hasOwnProperty("pointVisible")&&this.pointVisible&&(u.pointVisible=this.pointVisible):"gltf"===this.feature.minemapInstance.type&&u.hasOwnProperty("pointVisible")&&this.pointVisible&&(u.pointVisible=this.pointVisible)}}}else if(this.feature.children)for(var p=0;p<this.feature.children.length;p++){var c=this.feature.children[p],d=c.minemapInstance.type,y=c.minemapInstance.style;c.minemapInstance.layer?
// 判断线面，同时区分线和边框线
"lineLayer"===d?y.strokeVisible?this.strokeVisible=y.strokeVisible:y.lineVisible&&(this.lineVisible=clone$1(y.lineVisible)):"fillLayer"===d||"extrusinLayer"===d?this.fillVisible=clone$1(y.fillVisible):"symbolLayer"===d&&(this.pointVisible=clone$1(y.pointVisible)):c.minemapInstance.primitive&&("polylinePrimitive"===d?y.strokeVisible?this.strokeVisible=clone$1(y.strokeVisible):y.lineVisible&&(this.lineVisible=clone$1(y.lineVisible)):"polygonPrimitive"===d?this.fillVisible=clone$1(y.fillVisible):"billboard"===d&&(this.pointVisible=clone$1(y.pointVisible)))}else if(this.feature.minemapInstance){
// 暂时简单处理，复杂的在处理细分
var f=this.feature.minemapInstance.style;this.feature.minemapInstance.layer?
// 需要知道线还是面图层
f.fillVisible?
// 面
this.fillVisible=clone$1(f.fillVisible):f.lineVisible?
// 线
this.lineVisible=clone$1(f.lineVisible):f.pointVisible&&(
// 点
this.pointVisible=clone$1(f.pointVisible)):this.feature.minemapInstance.marker?
// 设置dom原始的透明度
this.pointVisible=clone$1(f.pointVisible):this.feature.minemapInstance.primitive?f.fillVisible?(
// 面
this.fillVisible=clone$1(f.fillVisible),"wallPrimitive"===this.feature.minemapInstance.type&&(this.strokeVisible=clone$1(f.strokeVisible))):f.lineVisible?
// 线
this.lineVisible=clone$1(f.lineVisible):f.pointVisible&&(this.pointVisible=clone$1(f.pointVisible)):"gltf"===this.feature.minemapInstance.type&&(this.pointVisible=clone$1(f.pointVisible))}}
/**
       * 设置对应标号的组成部分可见和不可见
       * @param {boolean}               pointVisible     组成标号的点是否可见
       * @param {boolean}               lineVisible      组成标号的线是否可见
       * @param {boolean}               strokeVisible    组成标号的边框线是否可见
       * @param {boolean}               fillVisible      组成标号的填充面是否可见
       */},{key:"setVisible",value:function setVisible(e,t,i,r){if(this.feature.children)for(var n=0;n<this.feature.children.length;n++){var o,s=this.feature.children[n],l=null==s||null===(o=s.minemapInstance)||void 0===o?void 0:o.type;s.minemapInstance.layer?"lineLayer"===l?defined(i)?this._map.setLayoutProperty(s.minemapInstance.layer.id,"visibility",i?"visible":"none"):defined(t)&&this._map.setLayoutProperty(s.minemapInstance.layer.id,"visibility",t?"visible":"none"):"fillLayer"!==l&&"extrusionLayer"!==l||!defined(r)?"symbolLayer"===l&&defined(e)&&this._map.setLayoutProperty(s.minemapInstance.layer.id,"visibility",e?"visible":"none"):this._map.setLayoutProperty(s.minemapInstance.layer.id,"visibility",r?"visible":"none"):s.minemapInstance.primitive&&("polylinePrimitive"===l?defined(i)?s.minemapInstance.primitive.show=i:defined(t)&&(s.minemapInstance.primitive.show=t):"polygonPrimitive"===l&&defined(r)?s.minemapInstance.primitive.show=r:"billboard"===l&&defined(e)&&(s.minemapInstance.primitive.show=e))}else if(this.feature.minemapInstance){var h=this.feature.minemapInstance.type;this.feature.minemapInstance.layer?
// 需要知道线还是面图层
"lineLayer"===h?defined(i)?this._map.setLayoutProperty(this.feature.minemapInstance.layer.id,"visibility",strokeOpacity?"visible":"none"):defined(t)&&this._map.setLayoutProperty(this.feature.minemapInstance.layer.id,"visibility",t?"visible":"none"):"fillLayer"!==h&&"extrusionLayer"!==h||!defined(r)?"symbolLayer"===h&&defined(e)&&this._map.setLayoutProperty(this.feature.minemapInstance.layer.id,"visibility",e?"visible":"none"):this._map.setLayoutProperty(this.feature.minemapInstance.layer.id,"visibility",r?"visible":"none"):this.feature.minemapInstance.marker&&defined(e)?this.feature.minemapInstance.marker._element.firstChild.style.display=e?"block":"none":this.feature.minemapInstance.primitive?"polylinePrimitive"===h?defined(i)?this.feature.minemapInstance.primitive.show=i:defined(t)&&(this.feature.minemapInstance.primitive.show=t):"polygonPrimitive"===h&&defined(r)?this.feature.minemapInstance.primitive.show=r:"billboard"===h&&defined(e)?this.feature.minemapInstance.primitive.show=e:"wallPrimitive"===h&&(defined(r)&&(this.feature.minemapInstance.primitive.show=r),defined(i)&&(this.feature.minemapInstance.outlinePrimitive.show=i)):"gltf"===this.feature.minemapInstance.type&&defined(e)&&(this.feature.minemapInstance.sceneComponent.visibility=e?"visible":"none")}}
// 复位
},{key:"reset",value:function reset(){_superPropGet(FlickerAnimation,"reset",this,3)([]),this.setVisible(this.pointVisible,this.lineVisible,this.strokeVisible,this.fillVisible)}}])}(tt);
/**
   * 点绘制类
   * @property {{}} options
   * @property {string}                        options.type                            标绘符号类型
   * @property {string}                        options.subType                         标号名称类型
   * @property {string}                        options.code                            标绘符号编码
   * @property {style}                         [options.style = {}]                    标绘符号样式
   * @property {string}                        [options.id]                            标绘对象的唯一标识
   */var at=
/**
   * Removes all key-value entries from the list cache.
   *
   * @private
   * @name clear
   * @memberOf ListCache
   */
function listCacheClear$1(){this.__data__=[],this.size=0};
/**
   * Performs a
   * [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
   * comparison between two values to determine if they are equivalent.
   *
   * @static
   * @memberOf _
   * @since 4.0.0
   * @category Lang
   * @param {*} value The value to compare.
   * @param {*} other The other value to compare.
   * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
   * @example
   *
   * var object = { 'a': 1 };
   * var other = { 'a': 1 };
   *
   * _.eq(object, object);
   * // => true
   *
   * _.eq(object, other);
   * // => false
   *
   * _.eq('a', 'a');
   * // => true
   *
   * _.eq('a', Object('a'));
   * // => false
   *
   * _.eq(NaN, NaN);
   * // => true
   */var st=function eq$2(e,t){return e===t||e!=e&&t!=t},lt=st;var ht=
/**
   * Gets the index at which the `key` is found in `array` of key-value pairs.
   *
   * @private
   * @param {Array} array The array to inspect.
   * @param {*} key The key to search for.
   * @returns {number} Returns the index of the matched value, else `-1`.
   */
function assocIndexOf$4(e,t){for(var i=e.length;i--;)if(lt(e[i][0],t))return i;return-1},ut=ht,pt=Array.prototype.splice;var ct=
/**
   * Removes `key` and its value from the list cache.
   *
   * @private
   * @name delete
   * @memberOf ListCache
   * @param {string} key The key of the value to remove.
   * @returns {boolean} Returns `true` if the entry was removed, else `false`.
   */
function listCacheDelete$1(e){var t=this.__data__,i=ut(t,e);return!(i<0)&&(i==t.length-1?t.pop():pt.call(t,i,1),--this.size,!0)},dt=ht;var yt=
/**
   * Gets the list cache value for `key`.
   *
   * @private
   * @name get
   * @memberOf ListCache
   * @param {string} key The key of the value to get.
   * @returns {*} Returns the entry value.
   */
function listCacheGet$1(e){var t=this.__data__,i=dt(t,e);return i<0?void 0:t[i][1]},ft=ht;var mt=ht;var gt=
/**
   * Sets the list cache `key` to `value`.
   *
   * @private
   * @name set
   * @memberOf ListCache
   * @param {string} key The key of the value to set.
   * @param {*} value The value to set.
   * @returns {Object} Returns the list cache instance.
   */
function listCacheSet$1(e,t){var i=this.__data__,r=mt(i,e);return r<0?(++this.size,i.push([e,t])):i[r][1]=t,this},vt=at,Pt=ct,_t=yt,wt=
/**
   * Checks if a list cache value for `key` exists.
   *
   * @private
   * @name has
   * @memberOf ListCache
   * @param {string} key The key of the entry to check.
   * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
   */
function listCacheHas$1(e){return ft(this.__data__,e)>-1},Tt=gt;
/**
   * Creates an list cache object.
   *
   * @private
   * @constructor
   * @param {Array} [entries] The key-value pairs to cache.
   */
function ListCache$4(e){var t=-1,i=null==e?0:e.length;for(this.clear();++t<i;){var r=e[t];this.set(r[0],r[1])}}
// Add methods to `ListCache`.
ListCache$4.prototype.clear=vt,ListCache$4.prototype.delete=Pt,ListCache$4.prototype.get=_t,ListCache$4.prototype.has=wt,ListCache$4.prototype.set=Tt;var kt=ListCache$4,bt=kt;var Mt=
/**
   * Removes all key-value entries from the stack.
   *
   * @private
   * @name clear
   * @memberOf Stack
   */
function stackClear$1(){this.__data__=new bt,this.size=0};
/**
   * Removes `key` and its value from the stack.
   *
   * @private
   * @name delete
   * @memberOf Stack
   * @param {string} key The key of the value to remove.
   * @returns {boolean} Returns `true` if the entry was removed, else `false`.
   */var Ot=function stackDelete$1(e){var t=this.__data__,i=t.delete(e);return this.size=t.size,i};
/**
   * Gets the stack value for `key`.
   *
   * @private
   * @name get
   * @memberOf Stack
   * @param {string} key The key of the value to get.
   * @returns {*} Returns the entry value.
   */var St=function stackGet$1(e){return this.__data__.get(e)};
/**
   * Checks if a stack value for `key` exists.
   *
   * @private
   * @name has
   * @memberOf Stack
   * @param {string} key The key of the entry to check.
   * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
   */var It=function stackHas$1(e){return this.__data__.has(e)},Ct="object"==typeof i&&i&&i.Object===Object&&i,At=Ct,Dt="object"==typeof self&&self&&self.Object===Object&&self,xt=At||Dt||Function("return this")(),Ft=xt.Symbol,Lt=Ft,Et=Object.prototype,Rt=Et.hasOwnProperty,Bt=Et.toString,Vt=Lt?Lt.toStringTag:void 0;
/** Detect free variable `global` from Node.js. */var Ht=
/**
   * A specialized version of `baseGetTag` which ignores `Symbol.toStringTag` values.
   *
   * @private
   * @param {*} value The value to query.
   * @returns {string} Returns the raw `toStringTag`.
   */
function getRawTag$1(e){var t=Rt.call(e,Vt),i=e[Vt];try{e[Vt]=void 0;var r=!0}catch(e){}var n=Bt.call(e);return r&&(t?e[Vt]=i:delete e[Vt]),n},Nt=Object.prototype.toString;
/** Used for built-in method references. */var Ut=Ht,Gt=
/**
   * Converts `value` to a string using `Object.prototype.toString`.
   *
   * @private
   * @param {*} value The value to convert.
   * @returns {string} Returns the converted string.
   */
function objectToString$1(e){return Nt.call(e)},Wt=Ft?Ft.toStringTag:void 0;var jt=
/**
   * The base implementation of `getTag` without fallbacks for buggy environments.
   *
   * @private
   * @param {*} value The value to query.
   * @returns {string} Returns the `toStringTag`.
   */
function baseGetTag$4(e){return null==e?void 0===e?"[object Undefined]":"[object Null]":Wt&&Wt in Object(e)?Ut(e):Gt(e)};
/**
   * Checks if `value` is the
   * [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
   * of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
   *
   * @static
   * @memberOf _
   * @since 0.1.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is an object, else `false`.
   * @example
   *
   * _.isObject({});
   * // => true
   *
   * _.isObject([1, 2, 3]);
   * // => true
   *
   * _.isObject(_.noop);
   * // => true
   *
   * _.isObject(null);
   * // => false
   */var $t=function isObject$2(e){var t=typeof e;return null!=e&&("object"==t||"function"==t)},zt=jt,qt=$t;var Yt,Xt=
/**
   * Checks if `value` is classified as a `Function` object.
   *
   * @static
   * @memberOf _
   * @since 0.1.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is a function, else `false`.
   * @example
   *
   * _.isFunction(_);
   * // => true
   *
   * _.isFunction(/abc/);
   * // => false
   */
function isFunction$2(e){if(!qt(e))return!1;
// The use of `Object#toString` avoids issues with the `typeof` operator
// in Safari 9 which returns 'object' for typed arrays and other constructors.
var t=zt(e);return"[object Function]"==t||"[object GeneratorFunction]"==t||"[object AsyncFunction]"==t||"[object Proxy]"==t},Kt=xt["__core-js_shared__"],Qt=(Yt=/[^.]+$/.exec(Kt&&Kt.keys&&Kt.keys.IE_PROTO||""))?"Symbol(src)_1."+Yt:"";var Zt=
/**
   * Checks if `func` has its source masked.
   *
   * @private
   * @param {Function} func The function to check.
   * @returns {boolean} Returns `true` if `func` is masked, else `false`.
   */
function isMasked$1(e){return!!Qt&&Qt in e},Jt=Function.prototype.toString;
/** Used for built-in method references. */var ei=
/**
   * Converts `func` to its source code.
   *
   * @private
   * @param {Function} func The function to convert.
   * @returns {string} Returns the source code.
   */
function toSource$2(e){if(null!=e){try{return Jt.call(e)}catch(e){}try{return e+""}catch(e){}}return""},ti=Xt,ii=Zt,ri=$t,ni=ei,oi=/^\[object .+?Constructor\]$/,ai=Function.prototype,si=Object.prototype,li=ai.toString,hi=si.hasOwnProperty,ui=RegExp("^"+li.call(hi).replace(/[\\^$.*+?()[\]{}|]/g,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");var pi=
/**
   * The base implementation of `_.isNative` without bad shim checks.
   *
   * @private
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is a native function,
   *  else `false`.
   */
function baseIsNative$1(e){return!(!ri(e)||ii(e))&&(ti(e)?ui:oi).test(ni(e))},ci=
/**
   * Gets the value at `key` of `object`.
   *
   * @private
   * @param {Object} [object] The object to query.
   * @param {string} key The key of the property to get.
   * @returns {*} Returns the property value.
   */
function getValue$1(e,t){return null==e?void 0:e[t]};var di=
/**
   * Gets the native function at `key` of `object`.
   *
   * @private
   * @param {Object} object The object to query.
   * @param {string} key The key of the method to get.
   * @returns {*} Returns the function if it's native, else `undefined`.
   */
function getNative$6(e,t){var i=ci(e,t);return pi(i)?i:void 0},yi=di(xt,"Map"),fi=di(Object,"create"),mi=fi;var gi=
/**
   * Removes all key-value entries from the hash.
   *
   * @private
   * @name clear
   * @memberOf Hash
   */
function hashClear$1(){this.__data__=mi?mi(null):{},this.size=0};
/**
   * Removes `key` and its value from the hash.
   *
   * @private
   * @name delete
   * @memberOf Hash
   * @param {Object} hash The hash to modify.
   * @param {string} key The key of the value to remove.
   * @returns {boolean} Returns `true` if the entry was removed, else `false`.
   */var vi=function hashDelete$1(e){var t=this.has(e)&&delete this.__data__[e];return this.size-=t?1:0,t},Pi=fi,_i=Object.prototype.hasOwnProperty;var wi=
/**
   * Gets the hash value for `key`.
   *
   * @private
   * @name get
   * @memberOf Hash
   * @param {string} key The key of the value to get.
   * @returns {*} Returns the entry value.
   */
function hashGet$1(e){var t=this.__data__;if(Pi){var i=t[e];return"__lodash_hash_undefined__"===i?void 0:i}return _i.call(t,e)?t[e]:void 0},Ti=fi,ki=Object.prototype.hasOwnProperty;var bi=fi;var Mi=gi,Oi=vi,Si=wi,Ii=
/**
   * Checks if a hash value for `key` exists.
   *
   * @private
   * @name has
   * @memberOf Hash
   * @param {string} key The key of the entry to check.
   * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
   */
function hashHas$1(e){var t=this.__data__;return Ti?void 0!==t[e]:ki.call(t,e)},Ci=
/**
   * Sets the hash `key` to `value`.
   *
   * @private
   * @name set
   * @memberOf Hash
   * @param {string} key The key of the value to set.
   * @param {*} value The value to set.
   * @returns {Object} Returns the hash instance.
   */
function hashSet$1(e,t){var i=this.__data__;return this.size+=this.has(e)?0:1,i[e]=bi&&void 0===t?"__lodash_hash_undefined__":t,this};
/**
   * Creates a hash object.
   *
   * @private
   * @constructor
   * @param {Array} [entries] The key-value pairs to cache.
   */
function Hash$1(e){var t=-1,i=null==e?0:e.length;for(this.clear();++t<i;){var r=e[t];this.set(r[0],r[1])}}
// Add methods to `Hash`.
Hash$1.prototype.clear=Mi,Hash$1.prototype.delete=Oi,Hash$1.prototype.get=Si,Hash$1.prototype.has=Ii,Hash$1.prototype.set=Ci;var Ai=Hash$1,Di=kt,xi=yi;var Fi=
/**
   * Checks if `value` is suitable for use as unique object key.
   *
   * @private
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is suitable, else `false`.
   */
function isKeyable$1(e){var t=typeof e;return"string"==t||"number"==t||"symbol"==t||"boolean"==t?"__proto__"!==e:null===e};var Li=
/**
   * Gets the data for `map`.
   *
   * @private
   * @param {Object} map The map to query.
   * @param {string} key The reference key.
   * @returns {*} Returns the map data.
   */
function getMapData$4(e,t){var i=e.__data__;return Fi(t)?i["string"==typeof t?"string":"hash"]:i.map},Ei=Li;var Ri=Li;var Bi=Li;var Vi=Li;var Hi=
/**
   * Removes all key-value entries from the map.
   *
   * @private
   * @name clear
   * @memberOf MapCache
   */
function mapCacheClear$1(){this.size=0,this.__data__={hash:new Ai,map:new(xi||Di),string:new Ai}},Ni=
/**
   * Removes `key` and its value from the map.
   *
   * @private
   * @name delete
   * @memberOf MapCache
   * @param {string} key The key of the value to remove.
   * @returns {boolean} Returns `true` if the entry was removed, else `false`.
   */
function mapCacheDelete$1(e){var t=Ei(this,e).delete(e);return this.size-=t?1:0,t},Ui=
/**
   * Gets the map value for `key`.
   *
   * @private
   * @name get
   * @memberOf MapCache
   * @param {string} key The key of the value to get.
   * @returns {*} Returns the entry value.
   */
function mapCacheGet$1(e){return Ri(this,e).get(e)},Gi=
/**
   * Checks if a map value for `key` exists.
   *
   * @private
   * @name has
   * @memberOf MapCache
   * @param {string} key The key of the entry to check.
   * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
   */
function mapCacheHas$1(e){return Bi(this,e).has(e)},Wi=
/**
   * Sets the map `key` to `value`.
   *
   * @private
   * @name set
   * @memberOf MapCache
   * @param {string} key The key of the value to set.
   * @param {*} value The value to set.
   * @returns {Object} Returns the map cache instance.
   */
function mapCacheSet$1(e,t){var i=Vi(this,e),r=i.size;return i.set(e,t),this.size+=i.size==r?0:1,this};
/**
   * Creates a map cache object to store key-value pairs.
   *
   * @private
   * @constructor
   * @param {Array} [entries] The key-value pairs to cache.
   */
function MapCache$2(e){var t=-1,i=null==e?0:e.length;for(this.clear();++t<i;){var r=e[t];this.set(r[0],r[1])}}
// Add methods to `MapCache`.
MapCache$2.prototype.clear=Hi,MapCache$2.prototype.delete=Ni,MapCache$2.prototype.get=Ui,MapCache$2.prototype.has=Gi,MapCache$2.prototype.set=Wi;var ji=MapCache$2,$i=kt,zi=yi,qi=ji;var Yi=kt,Xi=Mt,Ki=Ot,Qi=St,Zi=It,Ji=
/**
   * Sets the stack `key` to `value`.
   *
   * @private
   * @name set
   * @memberOf Stack
   * @param {string} key The key of the value to set.
   * @param {*} value The value to set.
   * @returns {Object} Returns the stack cache instance.
   */
function stackSet$1(e,t){var i=this.__data__;if(i instanceof $i){var r=i.__data__;if(!zi||r.length<199)return r.push([e,t]),this.size=++i.size,this;i=this.__data__=new qi(r)}return i.set(e,t),this.size=i.size,this};
/**
   * Creates a stack cache object to store key-value pairs.
   *
   * @private
   * @constructor
   * @param {Array} [entries] The key-value pairs to cache.
   */
function Stack$1(e){var t=this.__data__=new Yi(e);this.size=t.size}
// Add methods to `Stack`.
Stack$1.prototype.clear=Xi,Stack$1.prototype.delete=Ki,Stack$1.prototype.get=Qi,Stack$1.prototype.has=Zi,Stack$1.prototype.set=Ji;var er=Stack$1;
/** Used to stand-in for `undefined` hash values. */var tr=ji,ir=
/**
   * Adds `value` to the array cache.
   *
   * @private
   * @name add
   * @memberOf SetCache
   * @alias push
   * @param {*} value The value to cache.
   * @returns {Object} Returns the cache instance.
   */
function setCacheAdd$1(e){return this.__data__.set(e,"__lodash_hash_undefined__"),this},rr=
/**
   * Checks if `value` is in the array cache.
   *
   * @private
   * @name has
   * @memberOf SetCache
   * @param {*} value The value to search for.
   * @returns {number} Returns `true` if `value` is found, else `false`.
   */
function setCacheHas$1(e){return this.__data__.has(e)};
/**
   *
   * Creates an array cache object to store unique values.
   *
   * @private
   * @constructor
   * @param {Array} [values] The values to cache.
   */
function SetCache$1(e){var t=-1,i=null==e?0:e.length;for(this.__data__=new tr;++t<i;)this.add(e[t])}
// Add methods to `SetCache`.
SetCache$1.prototype.add=SetCache$1.prototype.push=ir,SetCache$1.prototype.has=rr;var nr=
/**
   * A specialized version of `_.some` for arrays without support for iteratee
   * shorthands.
   *
   * @private
   * @param {Array} [array] The array to iterate over.
   * @param {Function} predicate The function invoked per iteration.
   * @returns {boolean} Returns `true` if any element passes the predicate check,
   *  else `false`.
   */
function arraySome$1(e,t){for(var i=-1,r=null==e?0:e.length;++i<r;)if(t(e[i],i,e))return!0;return!1};
/**
   * Checks if a `cache` value for `key` exists.
   *
   * @private
   * @param {Object} cache The cache to query.
   * @param {string} key The key of the entry to check.
   * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
   */var or=SetCache$1,ar=nr,sr=function cacheHas$1(e,t){return e.has(t)};var lr=
/**
   * A specialized version of `baseIsEqualDeep` for arrays with support for
   * partial deep comparisons.
   *
   * @private
   * @param {Array} array The array to compare.
   * @param {Array} other The other array to compare.
   * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
   * @param {Function} customizer The function to customize comparisons.
   * @param {Function} equalFunc The function to determine equivalents of values.
   * @param {Object} stack Tracks traversed `array` and `other` objects.
   * @returns {boolean} Returns `true` if the arrays are equivalent, else `false`.
   */
function equalArrays$2(e,t,i,r,n,o){var s=1&i,l=e.length,h=t.length;if(l!=h&&!(s&&h>l))return!1;
// Check that cyclic values are equal.
var u=o.get(e),p=o.get(t);if(u&&p)return u==t&&p==e;var c=-1,d=!0,y=2&i?new or:void 0;
// Ignore non-index properties.
for(o.set(e,t),o.set(t,e);++c<l;){var f=e[c],m=t[c];if(r)var g=s?r(m,f,c,t,e,o):r(f,m,c,e,t,o);if(void 0!==g){if(g)continue;d=!1;break}
// Recursively compare arrays (susceptible to call stack limits).
if(y){if(!ar(t,(function(e,t){if(!sr(y,t)&&(f===e||n(f,e,i,r,o)))return y.push(t)}))){d=!1;break}}else if(f!==m&&!n(f,m,i,r,o)){d=!1;break}}return o.delete(e),o.delete(t),d};var hr=
/**
   * Converts `map` to its key-value pairs.
   *
   * @private
   * @param {Object} map The map to convert.
   * @returns {Array} Returns the key-value pairs.
   */
function mapToArray$1(e){var t=-1,i=Array(e.size);return e.forEach((function(e,r){i[++t]=[r,e]})),i};
/**
   * Converts `set` to an array of its values.
   *
   * @private
   * @param {Object} set The set to convert.
   * @returns {Array} Returns the values.
   */var ur=function setToArray$1(e){var t=-1,i=Array(e.size);return e.forEach((function(e){i[++t]=e})),i},pr=xt.Uint8Array,cr=st,dr=lr,yr=hr,fr=ur,mr=Ft?Ft.prototype:void 0,gr=mr?mr.valueOf:void 0;var vr=
/**
   * A specialized version of `baseIsEqualDeep` for comparing objects of
   * the same `toStringTag`.
   *
   * **Note:** This function only supports comparing values with tags of
   * `Boolean`, `Date`, `Error`, `Number`, `RegExp`, or `String`.
   *
   * @private
   * @param {Object} object The object to compare.
   * @param {Object} other The other object to compare.
   * @param {string} tag The `toStringTag` of the objects to compare.
   * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
   * @param {Function} customizer The function to customize comparisons.
   * @param {Function} equalFunc The function to determine equivalents of values.
   * @param {Object} stack Tracks traversed `object` and `other` objects.
   * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
   */
function equalByTag$1(e,t,i,r,n,o,s){switch(i){case"[object DataView]":if(e.byteLength!=t.byteLength||e.byteOffset!=t.byteOffset)return!1;e=e.buffer,t=t.buffer;case"[object ArrayBuffer]":return!(e.byteLength!=t.byteLength||!o(new pr(e),new pr(t)));case"[object Boolean]":case"[object Date]":case"[object Number]":
// Coerce booleans to `1` or `0` and dates to milliseconds.
// Invalid dates are coerced to `NaN`.
return cr(+e,+t);case"[object Error]":return e.name==t.name&&e.message==t.message;case"[object RegExp]":case"[object String]":
// Coerce regexes to strings and treat strings, primitives and objects,
// as equal. See http://www.ecma-international.org/ecma-262/7.0/#sec-regexp.prototype.tostring
// for more details.
return e==t+"";case"[object Map]":var l=yr;case"[object Set]":var h=1&r;if(l||(l=fr),e.size!=t.size&&!h)return!1;
// Assume cyclic values are equal.
var u=s.get(e);if(u)return u==t;r|=2,
// Recursively compare objects (susceptible to call stack limits).
s.set(e,t);var p=dr(l(e),l(t),r,n,o,s);return s.delete(e),p;case"[object Symbol]":if(gr)return gr.call(e)==gr.call(t)}return!1};
/**
   * Appends the elements of `values` to `array`.
   *
   * @private
   * @param {Array} array The array to modify.
   * @param {Array} values The values to append.
   * @returns {Array} Returns `array`.
   */var Pr=function arrayPush$1(e,t){for(var i=-1,r=t.length,n=e.length;++i<r;)e[n+i]=t[i];return e},_r=Array.isArray,wr=Pr,Tr=_r;
/**
   * Checks if `value` is classified as an `Array` object.
   *
   * @static
   * @memberOf _
   * @since 0.1.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is an array, else `false`.
   * @example
   *
   * _.isArray([1, 2, 3]);
   * // => true
   *
   * _.isArray(document.body.children);
   * // => false
   *
   * _.isArray('abc');
   * // => false
   *
   * _.isArray(_.noop);
   * // => false
   */var kr=
/**
   * The base implementation of `getAllKeys` and `getAllKeysIn` which uses
   * `keysFunc` and `symbolsFunc` to get the enumerable property names and
   * symbols of `object`.
   *
   * @private
   * @param {Object} object The object to query.
   * @param {Function} keysFunc The function to get the keys of `object`.
   * @param {Function} symbolsFunc The function to get the symbols of `object`.
   * @returns {Array} Returns the array of property names and symbols.
   */
function baseGetAllKeys$1(e,t,i){var r=t(e);return Tr(e)?r:wr(r,i(e))};
/**
   * A specialized version of `_.filter` for arrays without support for
   * iteratee shorthands.
   *
   * @private
   * @param {Array} [array] The array to iterate over.
   * @param {Function} predicate The function invoked per iteration.
   * @returns {Array} Returns the new filtered array.
   */var br=function arrayFilter$1(e,t){for(var i=-1,r=null==e?0:e.length,n=0,o=[];++i<r;){var s=e[i];t(s,i,e)&&(o[n++]=s)}return o};
/**
   * This method returns a new empty array.
   *
   * @static
   * @memberOf _
   * @since 4.13.0
   * @category Util
   * @returns {Array} Returns the new empty array.
   * @example
   *
   * var arrays = _.times(2, _.stubArray);
   *
   * console.log(arrays);
   * // => [[], []]
   *
   * console.log(arrays[0] === arrays[1]);
   * // => false
   */var Mr=br,Or=function stubArray$1(){return[]},Sr=Object.prototype.propertyIsEnumerable,Ir=Object.getOwnPropertySymbols,Cr=Ir?function(e){return null==e?[]:(e=Object(e),Mr(Ir(e),(function(t){return Sr.call(e,t)})))}:Or;var Ar=
/**
   * The base implementation of `_.times` without support for iteratee shorthands
   * or max array length checks.
   *
   * @private
   * @param {number} n The number of times to invoke `iteratee`.
   * @param {Function} iteratee The function invoked per iteration.
   * @returns {Array} Returns the array of results.
   */
function baseTimes$1(e,t){for(var i=-1,r=Array(e);++i<e;)r[i]=t(i);return r};
/**
   * Checks if `value` is object-like. A value is object-like if it's not `null`
   * and has a `typeof` result of "object".
   *
   * @static
   * @memberOf _
   * @since 4.0.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
   * @example
   *
   * _.isObjectLike({});
   * // => true
   *
   * _.isObjectLike([1, 2, 3]);
   * // => true
   *
   * _.isObjectLike(_.noop);
   * // => false
   *
   * _.isObjectLike(null);
   * // => false
   */var Dr=function isObjectLike$4(e){return null!=e&&"object"==typeof e},xr=jt,Fr=Dr;var Lr=
/**
   * The base implementation of `_.isArguments`.
   *
   * @private
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is an `arguments` object,
   */
function baseIsArguments$1(e){return Fr(e)&&"[object Arguments]"==xr(e)},Er=Dr,Rr=Object.prototype,Br=Rr.hasOwnProperty,Vr=Rr.propertyIsEnumerable,Hr=Lr(function(){return arguments}())?Lr:function(e){return Er(e)&&Br.call(e,"callee")&&!Vr.call(e,"callee")},Nr=Hr,Ur={exports:{}};var Gr=
/**
   * This method returns `false`.
   *
   * @static
   * @memberOf _
   * @since 4.13.0
   * @category Util
   * @returns {boolean} Returns `false`.
   * @example
   *
   * _.times(2, _.stubFalse);
   * // => [false, false]
   */
function stubFalse(){return!1};!function(e,t){var i=xt,r=Gr,n=t&&!t.nodeType&&t,o=n&&e&&!e.nodeType&&e,s=o&&o.exports===n?i.Buffer:void 0,l=(s?s.isBuffer:void 0)||r;
/** Detect free variable `exports`. */e.exports=l}(Ur,Ur.exports);var Wr=Ur.exports,jr=/^(?:0|[1-9]\d*)$/;
/** Used as references for various `Number` constants. */var $r=
/**
   * Checks if `value` is a valid array-like index.
   *
   * @private
   * @param {*} value The value to check.
   * @param {number} [length=MAX_SAFE_INTEGER] The upper bounds of a valid index.
   * @returns {boolean} Returns `true` if `value` is a valid index, else `false`.
   */
function isIndex$1(e,t){var i=typeof e;return!!(t=null==t?9007199254740991:t)&&("number"==i||"symbol"!=i&&jr.test(e))&&e>-1&&e%1==0&&e<t};
/** Used as references for various `Number` constants. */var zr=
/**
   * Checks if `value` is a valid array-like length.
   *
   * **Note:** This method is loosely based on
   * [`ToLength`](http://ecma-international.org/ecma-262/7.0/#sec-tolength).
   *
   * @static
   * @memberOf _
   * @since 4.0.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is a valid length, else `false`.
   * @example
   *
   * _.isLength(3);
   * // => true
   *
   * _.isLength(Number.MIN_VALUE);
   * // => false
   *
   * _.isLength(Infinity);
   * // => false
   *
   * _.isLength('3');
   * // => false
   */
function isLength$2(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=9007199254740991},qr=jt,Yr=zr,Xr=Dr,Kr={};Kr["[object Float32Array]"]=Kr["[object Float64Array]"]=Kr["[object Int8Array]"]=Kr["[object Int16Array]"]=Kr["[object Int32Array]"]=Kr["[object Uint8Array]"]=Kr["[object Uint8ClampedArray]"]=Kr["[object Uint16Array]"]=Kr["[object Uint32Array]"]=!0,Kr["[object Arguments]"]=Kr["[object Array]"]=Kr["[object ArrayBuffer]"]=Kr["[object Boolean]"]=Kr["[object DataView]"]=Kr["[object Date]"]=Kr["[object Error]"]=Kr["[object Function]"]=Kr["[object Map]"]=Kr["[object Number]"]=Kr["[object Object]"]=Kr["[object RegExp]"]=Kr["[object Set]"]=Kr["[object String]"]=Kr["[object WeakMap]"]=!1;var Qr=
/**
   * The base implementation of `_.isTypedArray` without Node.js optimizations.
   *
   * @private
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is a typed array, else `false`.
   */
function baseIsTypedArray$1(e){return Xr(e)&&Yr(e.length)&&!!Kr[qr(e)]};
/**
   * The base implementation of `_.unary` without support for storing metadata.
   *
   * @private
   * @param {Function} func The function to cap arguments for.
   * @returns {Function} Returns the new capped function.
   */var Zr=function baseUnary$1(e){return function(t){return e(t)}},Jr={exports:{}};!function(e,t){var i=Ct,r=t&&!t.nodeType&&t,n=r&&e&&!e.nodeType&&e,o=n&&n.exports===r&&i.process,s=function(){try{
// Use `util.types` for Node.js 10+.
var e=n&&n.require&&n.require("util").types;return e||o&&o.binding&&o.binding("util");
// Legacy `process.binding('util')` for Node.js < 10.
}catch(e){}}();
/** Detect free variable `exports`. */e.exports=s}(Jr,Jr.exports);var en=Jr.exports,tn=Qr,rn=Zr,nn=en&&en.isTypedArray,an=nn?rn(nn):tn,sn=Ar,ln=Nr,hn=_r,un=Wr,pn=$r,cn=an,dn=Object.prototype.hasOwnProperty;var yn=
/**
   * Creates an array of the enumerable property names of the array-like `value`.
   *
   * @private
   * @param {*} value The value to query.
   * @param {boolean} inherited Specify returning inherited property names.
   * @returns {Array} Returns the array of property names.
   */
function arrayLikeKeys$1(e,t){var i=hn(e),r=!i&&ln(e),n=!i&&!r&&un(e),o=!i&&!r&&!n&&cn(e),s=i||r||n||o,l=s?sn(e.length,String):[],h=l.length;for(var u in e)!t&&!dn.call(e,u)||s&&(
// Safari 9 has enumerable `arguments.length` in strict mode.
"length"==u||
// Node.js 0.10 has enumerable non-index properties on buffers.
n&&("offset"==u||"parent"==u)||
// PhantomJS 2 has enumerable non-index properties on typed arrays.
o&&("buffer"==u||"byteLength"==u||"byteOffset"==u)||
// Skip index properties.
pn(u,h))||l.push(u);return l},fn=Object.prototype;
/** Used for built-in method references. */var mn=
/**
   * Checks if `value` is likely a prototype object.
   *
   * @private
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is a prototype, else `false`.
   */
function isPrototype$1(e){var t=e&&e.constructor;return e===("function"==typeof t&&t.prototype||fn)};
/**
   * Creates a unary function that invokes `func` with its argument transformed.
   *
   * @private
   * @param {Function} func The function to wrap.
   * @param {Function} transform The argument transform.
   * @returns {Function} Returns the new function.
   */var gn=function overArg$1(e,t){return function(i){return e(t(i))}}(Object.keys,Object),vn=mn,Pn=gn,_n=Object.prototype.hasOwnProperty;var wn=Xt,Tn=zr;var kn=yn,bn=
/**
   * The base implementation of `_.keys` which doesn't treat sparse arrays as dense.
   *
   * @private
   * @param {Object} object The object to query.
   * @returns {Array} Returns the array of property names.
   */
function baseKeys$1(e){if(!vn(e))return Pn(e);var t=[];for(var i in Object(e))_n.call(e,i)&&"constructor"!=i&&t.push(i);return t},Mn=
/**
   * Checks if `value` is array-like. A value is considered array-like if it's
   * not a function and has a `value.length` that's an integer greater than or
   * equal to `0` and less than or equal to `Number.MAX_SAFE_INTEGER`.
   *
   * @static
   * @memberOf _
   * @since 4.0.0
   * @category Lang
   * @param {*} value The value to check.
   * @returns {boolean} Returns `true` if `value` is array-like, else `false`.
   * @example
   *
   * _.isArrayLike([1, 2, 3]);
   * // => true
   *
   * _.isArrayLike(document.body.children);
   * // => true
   *
   * _.isArrayLike('abc');
   * // => true
   *
   * _.isArrayLike(_.noop);
   * // => false
   */
function isArrayLike$1(e){return null!=e&&Tn(e.length)&&!wn(e)};var On=kr,Sn=Cr,In=
/**
   * Creates an array of the own enumerable property names of `object`.
   *
   * **Note:** Non-object values are coerced to objects. See the
   * [ES spec](http://ecma-international.org/ecma-262/7.0/#sec-object.keys)
   * for more details.
   *
   * @static
   * @since 0.1.0
   * @memberOf _
   * @category Object
   * @param {Object} object The object to query.
   * @returns {Array} Returns the array of property names.
   * @example
   *
   * function Foo() {
   *   this.a = 1;
   *   this.b = 2;
   * }
   *
   * Foo.prototype.c = 3;
   *
   * _.keys(new Foo);
   * // => ['a', 'b'] (iteration order is not guaranteed)
   *
   * _.keys('hi');
   * // => ['0', '1']
   */
function keys$1(e){return Mn(e)?kn(e):bn(e)};var Cn=
/**
   * Creates an array of own enumerable property names and symbols of `object`.
   *
   * @private
   * @param {Object} object The object to query.
   * @returns {Array} Returns the array of property names and symbols.
   */
function getAllKeys$1(e){return On(e,In,Sn)},An=Object.prototype.hasOwnProperty;var Dn=
/**
   * A specialized version of `baseIsEqualDeep` for objects with support for
   * partial deep comparisons.
   *
   * @private
   * @param {Object} object The object to compare.
   * @param {Object} other The other object to compare.
   * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
   * @param {Function} customizer The function to customize comparisons.
   * @param {Function} equalFunc The function to determine equivalents of values.
   * @param {Object} stack Tracks traversed `object` and `other` objects.
   * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
   */
function equalObjects$1(e,t,i,r,n,o){var s=1&i,l=Cn(e),h=l.length;if(h!=Cn(t).length&&!s)return!1;for(var u=h;u--;){var p=l[u];if(!(s?p in t:An.call(t,p)))return!1}
// Check that cyclic values are equal.
var c=o.get(e),d=o.get(t);if(c&&d)return c==t&&d==e;var y=!0;o.set(e,t),o.set(t,e);for(var f=s;++u<h;){var m=e[p=l[u]],g=t[p];if(r)var v=s?r(g,m,p,t,e,o):r(m,g,p,e,t,o);
// Recursively compare objects (susceptible to call stack limits).
if(!(void 0===v?m===g||n(m,g,i,r,o):v)){y=!1;break}f||(f="constructor"==p)}if(y&&!f){var P=e.constructor,_=t.constructor;
// Non `Object` object instances with different constructors are not equal.
P==_||!("constructor"in e)||!("constructor"in t)||"function"==typeof P&&P instanceof P&&"function"==typeof _&&_ instanceof _||(y=!1)}return o.delete(e),o.delete(t),y},xn=di(xt,"DataView"),Fn=yi,Ln=di(xt,"Promise"),En=di(xt,"Set"),Rn=di(xt,"WeakMap"),Bn=jt,Vn=ei,Hn="[object Map]",Nn="[object Promise]",Un="[object Set]",Gn="[object WeakMap]",Wn="[object DataView]",jn=Vn(xn),$n=Vn(Fn),zn=Vn(Ln),qn=Vn(En),Yn=Vn(Rn),Xn=Bn;
// Fallback for data views, maps, sets, and weak maps in IE 11 and promises in Node.js < 6.
(xn&&Xn(new xn(new ArrayBuffer(1)))!=Wn||Fn&&Xn(new Fn)!=Hn||Ln&&Xn(Ln.resolve())!=Nn||En&&Xn(new En)!=Un||Rn&&Xn(new Rn)!=Gn)&&(Xn=function(e){var t=Bn(e),i="[object Object]"==t?e.constructor:void 0,r=i?Vn(i):"";if(r)switch(r){case jn:return Wn;case $n:return Hn;case zn:return Nn;case qn:return Un;case Yn:return Gn}return t});var Kn=er,Qn=lr,Zn=vr,Jn=Dn,eo=Xn,to=_r,io=Wr,ro=an,no="[object Arguments]",oo="[object Array]",ao="[object Object]",so=Object.prototype.hasOwnProperty;var lo=
/**
   * A specialized version of `baseIsEqual` for arrays and objects which performs
   * deep comparisons and tracks traversed objects enabling objects with circular
   * references to be compared.
   *
   * @private
   * @param {Object} object The object to compare.
   * @param {Object} other The other object to compare.
   * @param {number} bitmask The bitmask flags. See `baseIsEqual` for more details.
   * @param {Function} customizer The function to customize comparisons.
   * @param {Function} equalFunc The function to determine equivalents of values.
   * @param {Object} [stack] Tracks traversed `object` and `other` objects.
   * @returns {boolean} Returns `true` if the objects are equivalent, else `false`.
   */
function baseIsEqualDeep$1(e,t,i,r,n,o){var s=to(e),l=to(t),h=s?oo:eo(e),u=l?oo:eo(t),p=(h=h==no?ao:h)==ao,c=(u=u==no?ao:u)==ao,d=h==u;if(d&&io(e)){if(!io(t))return!1;s=!0,p=!1}if(d&&!p)return o||(o=new Kn),s||ro(e)?Qn(e,t,i,r,n,o):Zn(e,t,h,i,r,n,o);if(!(1&i)){var y=p&&so.call(e,"__wrapped__"),f=c&&so.call(t,"__wrapped__");if(y||f){var m=y?e.value():e,g=f?t.value():t;return o||(o=new Kn),n(m,g,i,r,o)}}return!!d&&(o||(o=new Kn),Jn(e,t,i,r,n,o))},ho=Dr;var uo=
/**
   * The base implementation of `_.isEqual` which supports partial comparisons
   * and tracks traversed objects.
   *
   * @private
   * @param {*} value The value to compare.
   * @param {*} other The other value to compare.
   * @param {boolean} bitmask The bitmask flags.
   *  1 - Unordered comparison
   *  2 - Partial comparison
   * @param {Function} [customizer] The function to customize comparisons.
   * @param {Object} [stack] Tracks traversed `value` and `other` objects.
   * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
   */
function baseIsEqual$1(e,t,i,r,n){return e===t||(null==e||null==t||!ho(e)&&!ho(t)?e!=e&&t!=t:lo(e,t,i,r,baseIsEqual$1,n))},po=uo;var co=getDefaultExportFromCjs((
/**
   * Performs a deep comparison between two values to determine if they are
   * equivalent.
   *
   * **Note:** This method supports comparing arrays, array buffers, booleans,
   * date objects, error objects, maps, numbers, `Object` objects, regexes,
   * sets, strings, symbols, and typed arrays. `Object` objects are compared
   * by their own, not inherited, enumerable properties. Functions and DOM
   * nodes are compared by strict equality, i.e. `===`.
   *
   * @static
   * @memberOf _
   * @since 0.1.0
   * @category Lang
   * @param {*} value The value to compare.
   * @param {*} other The other value to compare.
   * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
   * @example
   *
   * var object = { 'a': 1 };
   * var other = { 'a': 1 };
   *
   * _.isEqual(object, other);
   * // => true
   *
   * object === other;
   * // => false
   */
function isEqual(e,t){return po(e,t)})),yo=function(){
/**
     * 创建动画
     *
     * @param {feature}   feature                        标号的feature对象
     * @param {{}}        animationParams                动画对象参数
     * @param {string}    animationParams.animationType  动画类型
     * @param {number}    animationParams.duration       动画一次时长/单位：秒
     * @param {number}    animationParams.loop           动画循环次数
     * @param {number}    animationParams.delay          动画延迟播放时长//单位：秒
     * @param {number}    animationParams.showTime       闪烁动画的显示时长
     * @param {number}    animationParams.hiddenTime     闪烁动画的隐藏时长
     * @param {number}    animationParams.rate           动画的倍速
     * @param {Array}     animationParams.positions      路径动画点：比如[120,46,1000, 122, 45, 2000],经纬高
     */
return _createClass((function AnimationCollection(e){var t=e.map,i=e.editor;_classCallCheck(this,AnimationCollection),this._map=t,this._editor=i,this.animations=[],this.requestAnimationFrameId=0,this.pauseStatus=!1,this.playStatus=!1}),[{key:"createAnimation",value:function createAnimation(e,t){if(e){if(e.children)for(var i=0;i<e.children.length;i++){e.children[i].minemapInstance.style.animations.push(t)}else e.minemapInstance&&e.minemapInstance.style.animations&&e.minemapInstance.style.animations.push(t);
// 这里重绘一次，是为了设置后，将属性记录，用户可以查询和修改
var r=e.getData();e.setData(r,this._map,this._editor)}else console.error("请传入创建动画的对象feature")}
/**
       * 播放动画
       *
       * @param {{}} options
       * @param {feature} options.feature  		            播放动画的对象：标号feature
       * @param {Boolean} options.visible 		            播放动画时，ture所有动画可见，false播放到动画时候才可见，
       * @param {Boolean} options.allowPick 		          播放动画时，true标号可选中, false不可选中
       * @param {Boolean} options.recoverImportData 		        前提是导入数据设置不可见，在动画播放过程中显示，不然会出问题
       */},{key:"play",value:function play(e){if(this.pauseStatus)return this.resume(),this.pauseStatus=!1,void(
// 还需要添加判断 requestAnimationFrame是不是在执行，
this.requestAnimationFrameId||this._animate());this.playStatus&&this.reset();
// 删除tween中的动画，因为没移除，修改动画播放参数效果不正确问题
for(var t=0;t<this.animations.length;t++)et.remove(this.animations[t].tween);var i;
// 这里需要判断选中的feature是不是有动画，在有动画的情况下，播放全部动画，这时候需要删除选中标识
(this.animations=[],this._editor.selectedFeature)&&(
// 这里判断动画是不是选中状态，是的话，取消选中状态，判断所有的动画结束
e&&e.feature?this._editor.selectedFeature.id===e.feature.id&&this._editor._controlPointsFeature.destroyHelpDom():(this._editor.selectedFeature.children&&this._editor.selectedFeature.children[0].minemapInstance.style.animations.length>0||(null===(i=this._editor.selectedFeature.minemapInstance)||void 0===i||null===(i=i.style)||void 0===i?void 0:i.animations.length)>0)&&this._editor._controlPointsFeature.destroyHelpDom());e&&e.feature?
// 这里单播放预览
this.animations=this._getFeatureAnimation(e,e.feature):this.animations=this._getAllAnimation(e),cancelAnimationFrame(this.requestAnimationFrameId),this.startTime=(new Date).getTime();for(var r=0;r<this.animations.length;r++)this.animations[r]&&(this.playStatus=!0,this.animations[r].start());this._animate()}
/**
       * 触发单帧的循环
       */},{key:"_animate",value:function _animate(){
// 这里需要注意下，这里只能用TWEEN.update()才可以使用暂停和重新播放，TWEEN.tween.update()可以播放动画，但是无法其他操作
var e=et.getAll();// 获取所有激活tween数组
if(e&&0===e.length){
// 这里判断所有动画结束
var t=this;setTimeout((function(){cancelAnimationFrame(t.requestAnimationFrameId),t.requestAnimationFrameId=null,t.pauseStatus||(t._finishAnimationShowSelect(),t.playStatus=!1)}),100)}
// 这里只能销毁插件才可以停止
else this.requestAnimationFrameId=requestAnimationFrame(this._animate.bind(this))}
/**
       * 删除单个动画
       *
       * @param {feature} feature  		                     播放动画的标号对象
       * @param {{}}        animationParams                动画对象参数
       * @param {string}    animationParams.animationType  动画类型
       * @param {number}    animationParams.duration       动画一次时长/单位：秒
       * @param {number}    animationParams.loop           动画循环次数
       * @param {number}    animationParams.showTime       闪烁动画的显示时长
       * @param {number}    animationParams.hiddenTime     闪烁动画的隐藏时长
       * @param {number}    animationParams.delay          动画延迟播放时长//单位：秒
       * @param {Boolean}   animationParams.cameraFollow   模型路径动画：是不是视野跟随
       * @param {number}    animationParams.bearing        模型路径动画：视野跟随时的旋转角度
       * @param {number}    animationParams.pitch          模型路径动画：视野跟随时的俯仰角
       * @param {number}    animationParams.distance       模型路径动画：视野根据的距离
       * @param {Array}     animationParams.positions      路径动画点：比如[120,46,1000, 122, 45, 2000],经纬高
       * @param {Boolean}   animationParams.stopStartPosition 路径动画结束是否停在起点：true：停在起点，false:停在结束点
       */},{key:"removeAnimation",value:function removeAnimation(e,t){
// 这里需要传入移除动画的动画对象参数，因为一个标号可能有多个动画
var i;if(e.children)for(var r=0;r<e.children.length;r++)for(var n=e.children[r],o=(i=n.minemapInstance.style.animations).length-1;o>=0;o--){var s=i[o];co(s,t)&&(this._removeSameAnimation(t,e.id),n.minemapInstance.style.animations.splice(o,1))}else for(var l=(i=e.minemapInstance.style.animations).length-1;l>=0;l--){var h,u,p=i[l];
// 判断如果是路径动画，删除动画的时候有跟随动画，删除跟随动画
if("gltf"===e.minemapInstance.type&&p.cameraFollow)(null==e||null===(h=e.minemapInstance)||void 0===h||null===(h=h.sceneComponent)||void 0===h?void 0:h.id)===(null===(u=this._map)||void 0===u||null===(u=u.trackingOptions)||void 0===u?void 0:u.trackingModel)&&(this._map.trackingOptions=null);co(p,t)&&(this._removeSameAnimation(t,e.id),e.minemapInstance.style.animations.splice(l,1))}}
/**
       *
       * 删除所有动画
       */},{key:"removeAllAnimation",value:function removeAllAnimation(){for(
//遍历所有的feature，将所有feature中的style的animations赋值为空数组
var e=this._editor._history.dataStore.getAllFeatureInstances(),t=0;t<e.length;t++){var i=e[t];if(i.children)for(var r=0;r<i.children.length;r++){i.children[r].minemapInstance.style.animations=[]}else{var n,o;if("gltf"===i.minemapInstance.type)(null==i||null===(n=i.minemapInstance)||void 0===n||null===(n=n.sceneComponent)||void 0===n?void 0:n.id)===(null===(o=this._map)||void 0===o||null===(o=o.trackingOptions)||void 0===o?void 0:o.trackingModel)&&(this._map.trackingOptions=null);i.minemapInstance.style.animations=[]}}cancelAnimationFrame(this.requestAnimationFrameId);for(var s=0;s<this.animations.length;s++)this.animations[s].reset(),et.remove(this.animations[s].tween);this.animations=[],this._finishAnimationShowSelect()}
/**
       * 结束动画
       */},{key:"stop",value:function stop(){for(var e=0;e<this.animations.length;e++)this.animations[e]&&this.animations[e].stop()}
/**
       * 暂停动画
       */},{key:"pause",value:function pause(){for(var e=0;e<this.animations.length;e++)this.animations[e]&&this.animations[e].pause();this.pauseStatus=!0}
/**
       * 复位动画，复位对应的不可见、不可选中、以及动画播放的初始化状态
       */},{key:"reset",value:function reset(){this.stop(),this.pauseStatus=!1;for(var e=0;e<this.animations.length;e++)this.animations[e]&&this.animations[e].reset()}
/**
       * 暂停动画后，继续播放
       */},{key:"resume",value:function resume(){for(var e=0;e<this.animations.length;e++)this.animations[e].resume()}
// 获取所有含有动画的feature
},{key:"_getAllAnimation",value:function _getAllAnimation(e){
// 遍历所有feature的instance的style，判断aninations
for(var t=[],i=this._editor._history.dataStore.getAllFeatureInstances(),r=0;r<i.length;r++){var n=i[r],o=this._getFeatureAnimation(e,n);t=t.concat(o)}return t}
// 获取feature的动画
},{key:"_getFeatureAnimation",value:function _getFeatureAnimation(e,t){var i=[];if(t.children&&t.children.length)for(var r=t.children[0].minemapInstance.style.animations,n=0;n<r.length;n++){var o=r[n];if("growth"===o.animationType){var s=new it({params:o,feature:t,map:this._map,editor:this._editor,changeStyle:e});i.push(s)}if("gradientOpacity"===o.animationType){var l=new rt({params:o,feature:t,map:this._map,editor:this._editor,changeStyle:e});i.push(l)}if("flicker"===o.animationType){var h=new ot({params:o,feature:t,map:this._map,editor:this._editor,changeStyle:e});i.push(h)}}else if(t.minemapInstance){var u,p=null===(u=t.minemapInstance.style)||void 0===u?void 0:u.animations;if(p)for(var c=0;c<p.length;c++){var d=p[c];if("growth"===d.animationType){var y=new it({params:d,feature:t,map:this._map,editor:this._editor,changeStyle:e});i.push(y)}if("gradientOpacity"===d.animationType){var f=new rt({params:d,feature:t,map:this._map,editor:this._editor,changeStyle:e});i.push(f)}if("path"===d.animationType){var m=new nt({params:d,feature:t,map:this._map,editor:this._editor,changeStyle:e});i.push(m)}if("flicker"===d.animationType){var g=new ot({params:d,feature:t,map:this._map,editor:this._editor,changeStyle:e});i.push(g)}}}return i}
// 判断参数相等，从animations中删除，同时复位和移除tween动画
},{key:"_removeSameAnimation",value:function _removeSameAnimation(e,t){for(var i=this.animations.length-1;i>=0;i--)if(this.animations[i]._delay===e.delay&&this.animations[i]._duration===e.duration&&this.animations[i]._loop===e.loop&&this.animations[i]._showTime===e.showTime&&this.animations[i]._hiddenTime===e.hiddenTime&&this.animations[i].feature.id===t){var r=e.animationType;"growth"===r?r="growth-animation":"gradientOpacity"===r?r="opacity-animation":"path"===r?r="path-animation":"flicker"===r&&(r="flicker-animation"),this.animations[i]._type===r&&(this.animations[i].reset(),et.remove(this.animations[i].tween),this.animations.splice(i,1))}}
// 动画结束，如果有选中的标号且标号不显示标识，重新添加标识
},{key:"_finishAnimationShowSelect",value:function _finishAnimationShowSelect(){if(this._editor.selectedFeature&&0===this._editor._controlPointsFeature.controlPointsMarkers.length){var e=this._editor.selectedFeature.identificationCode;this._editor.selectedFeature=null,this._editor._featureEditor.changeMode({type:e.type,subType:e.subType,code:e.code,status:Z,id:e.id})}}
/**
       * 销毁动画集合类
       */},{key:"destroy",value:function destroy(){this.animations=[],cancelAnimationFrame(this.requestAnimationFrameId),this.requestAnimationFrameId=0,this.pauseStatus=!1}}])}(),fo=function(){
/**
     * 初始化标号编辑点
     * @param {feature}    activePlot       选中标号feature
     * @param {boolean}    needMidMarker    是不是需要绘制中间点marker
     * @param {boolean}    needMidMarker    不需要数据处理的marker
     */
return _createClass((function ControlPointsFeature(e){var t=this,i=e.map,r=e.editor;_classCallCheck(this,ControlPointsFeature),this._map=i,this._editor=r,this.controlPointsMarkers=[],this.modifyPointsMarkers=[],this.rotateMarkers=[],this.defaultRotateAngle=null,this.rotateCentetPoint=null,this.startRotateControlPoints=null,this.markerMousemovePosition=null,this.midMarkers=[],this.addMarkerDragState=!1,this.throttle=function(e,t){var i,r;return t=t||200,function(){var n=this,o=arguments,s=new Date;i&&s-i<t?(
// 如果上次执行的时间与现在的时间间隔小于指定的阈值，则清除定时器并重置
clearTimeout(r),r=setTimeout((function(){i=s,e.apply(n,o)}),t)):(
// 如果时间间隔足够，执行回调函数并更新上次执行的时间
i=s,e.apply(n,o))}},this.mousemoveCallback=this.throttle((function(e){t.markerMousemovePosition=t._map.getPositionByGPUPick(e.point,{ignoreNoneAllowPick:!0})}),this._editor.throttleTime)}),[{key:"initHelpDom",value:function initHelpDom(e,t,i){this.initControlPointsDom(e,t,i),this.initModifyPointsDom(e),t&&this.initMidDom(e)}
/**
       * 初始化标号控制点
       * @param {feature}    activePlot       标号feature
       */},{key:"initControlPointsDom",value:function initControlPointsDom(e,t,i){var r,n,o,s,l,h=e.getData().controlPoints,u=clone$1(h);if(i){var p={plotFeature:e};this._positionsToMarker(p,u)}else{var c=null!=e&&null!==(r=e.identificationCode)&&void 0!==r&&r.subType?null==e||null===(n=e.identificationCode)||void 0===n?void 0:n.subType:null==e||null===(o=e.identificationCode)||void 0===o?void 0:o.code;if(getUnitiveHeightByType({type:null==e||null===(s=e.identificationCode)||void 0===s?void 0:s.type,subType:c})&&e.children){for(
// 同时考虑是不是贴地，是贴地就是用到真实高度，不用修改，不是的话，修改高度
var d=!1,y=0;y<e.children.length;y++){var f;"altitude"===(null===(f=e.children[y])||void 0===f||null===(f=f.minemapInstance)||void 0===f||null===(f=f.style)||void 0===f?void 0:f.displayMode)&&(d=!0)}if(u=clone$1(h),d){for(var m=-1/0,g=0;g<h.length;g++)h[g][2]>m&&(m=h[g][2]);for(var v=0;v<u.length;v++)u[v][2]=m;var P={plotFeature:e};this._positionsToMarker(P,u)}else if(this._editor.demUrlArray.length>0||this._editor.tile3DUrlArray.length>0){for(var _=[],w=0;w<h.length;w++)_.push(h[w][0],h[w][1]);var T=setRequestParams({demUrlArray:this._editor.demUrlArray,tile3DUrlArray:this._editor.tile3DUrlArray,queryHeightUrl:this._editor.queryHeightUrl,positions:_,token:this._editor.token}),k=this._editor;getHeightAndUpdateControlPoints(T,{editor:k,plotFeature:e,callback:k._controlPointsFeature._positionsToMarker,noRedraw:!0,heightOffset:k.heightOffset})}else{for(var M=0;M<u.length;M++){var O=this._map.queryDEMHeightByLngLat(u[M]);
//数据赋值，因为取消选中，再次选中还有问题
u[M][2]=O.z}var S={plotFeature:e};this._positionsToMarker(S,u)}}else if(!getUnitiveHeightByType({type:null==e||null===(l=e.identificationCode)||void 0===l?void 0:l.type,subType:c})&&e.children){for(
// 判断是不是贴合，贴合重新计算高程，不贴合不管
var I=!1,C=0;C<e.children.length;C++){var A;"altitude"===(null===(A=e.children[C])||void 0===A||null===(A=A.minemapInstance)||void 0===A||null===(A=A.style)||void 0===A?void 0:A.displayMode)&&(I=!0)}if(I){var D={plotFeature:e};this._positionsToMarker(D,u)}else if(this._editor.demUrlArray.length>0||this._editor.tile3DUrlArray.length>0){for(var x=[],L=0;L<h.length;L++)x.push(h[L][0],h[L][1]);var E=setRequestParams({demUrlArray:this._editor.demUrlArray,tile3DUrlArray:this._editor.tile3DUrlArray,queryHeightUrl:this._editor.queryHeightUrl,positions:x,token:this._editor.token}),R=this._editor;getHeightAndUpdateControlPoints(E,{editor:R,plotFeature:e,callback:R._controlPointsFeature._positionsToMarker,noRedraw:!0,heightOffset:R.heightOffset})}else{for(var B=0;B<u.length;B++){var V=this._map.queryDEMHeightByLngLat(u[B]);
//数据赋值，因为取消选中，再次选中还有问题
u[B][2]=V.z}var H={plotFeature:e};this._positionsToMarker(H,u)}}else{var N={plotFeature:e};this._positionsToMarker(N,u)}}}
/**
       * 初始化标号的两点之间的中间点
       * @param {feature}    activePlot       标号feature
       */},{key:"initMidDom",value:function initMidDom(e){var t,i=this,r=e.getData().controlPoints,n=clone$1(r);if("polyline"===(null==e||null===(t=e.identificationCode)||void 0===t?void 0:t.subType)){
// 计算中心点
for(var o=[],s=0;s<=n.length-2;s++){var l=minemap.Transforms.cartographicToCartesian3(new minemap.Math.Vector3(n[s+1][0],n[s+1][1],0)),h=minemap.Transforms.cartographicToCartesian3(new minemap.Math.Vector3(n[s][0],n[s][1],0)),u=(new minemap.Math.Vector3).copy(l),p=(new minemap.Math.Vector3).copy(h),d=minemap.Math.Vector3.distance(u,p);if(d){var y=minemap.Transforms.generateArc({positions:[u,p],minDistance:d/2,height:0})[1],f=(n[s][2]+n[s+1][2])/2;o.push([y[0],y[1],f])}}for(var m=function _loop(){var t=o[g],n=document.createElement("div");n.style.width="10px",n.style.height="10px",n.style.zIndex=100,// 这个写配置项变量，因为这个属性可能影响用户，比如用户的dom元素使用css定位，设置zIndex，如果小于100，控制点marker会显示在用户上面
n.style["background-color"]="red",n.className="plot3DMidMarker_".concat(getUID$1()," plot3DMidMarker");var s=new minemap.Marker(n,{offset:[-5,-10]});s.properties={index:g,height:t[2]},s.setLngLat([t[0],t[1]]),
// 这里需要判断feature是layer还是primitive：决定marker高度
s.setAltitude(t[2]),s.addTo(i._map),s.setDraggable(!0),i.midMarkers.push(s),n.addEventListener("mousedown",(function(e){l.mouseDownInfo={time:(new Date).getTime(),point:[e.x,e.y]}})),n.addEventListener("mouseup",(function(t){if(!l.addMarkerDragState){var i={point:[t.x,t.y],time:(new Date).getTime()};if(isClick(l.mouseDownInfo,i)){
// 点击到marker就会将这个marker转换成控制点的marker，同时修改整体控制点和中间点
var r=e.getData(),n=r.controlPoints;l._editor.newAddMarkerState=!0;for(
// 需要知道点击marker的properties,获取是第几个
var o=0,s=0;s<l.midMarkers.length;s++){var h=l.midMarkers[s];h._element.className===t.target.className&&(o=h.properties.index+1,
// 重新计算控制点，同时这个数据插进控制点，清空和重绘
n.splice(o,0,[h._lngLat.lng,h._lngLat.lat,h.properties.height]))}l.addCommand(r,e),l._editor.fire(c.MIDDLEPOINT_CHANGE,{feature:e}),
//清空marker，重新计算
l._editor._featureEditor.changeMode({type:e.identificationCode.type,subType:e.identificationCode.subType,code:e.identificationCode.code,status:Z,id:e.identificationCode.id})}}}));var l=i;s.on("dragstart",(function(t){l.addMarkerDragState=!0,
// 先后顺序的问题，marker是先drag后move导致数据没变,所以每次dragStart清空
l.markerMousemovePosition=null,l._editor._changeAllFeatureAllowPick(!1),
// 绑定鼠标移动是为了获取鼠标的像素点求取真实位置
l._map.on("mousemove",l.mousemoveCallback);for(var i=0;i<l.midMarkers.length;i++)l.midMarkers[i]._element.style.opacity=0;l.destroyControlPointsMarker();var n=this._map.getPositionByGPUPick(t.target._pos,{ignoreNoneAllowPick:!0});r.splice(this.properties.index+1,0,[n[0],n[1],n[2]]);
// 解决动画播放后，修改控制点不动
var o=e.getData();o.controlPoints=r,e.isDrawing=!0,e.setData(o,this._map,l._editor),l._editor.fire(c.MIDDLEPOINT_DRAGSTART,{feature:e}),l._editor.dragControlPointMarkerState=!0})),s.on("drag",(function(){
// 根据marker的位置和索引，更新经纬度
var t=l.markerMousemovePosition;if(t){this.setLngLat([t[0],t[1]]),this.setAltitude(t[2]),
// 这里不需要实时添加，只需要将某一个点更新
r[this.properties.index+1]=[t[0],t[1],t[2]];
// 解决动画播放后，修改控制点不动
var i=e.getData();i.controlPoints=r,e.isDrawing=!0,e.setData(i,this._map,l._editor),l._editor.fire(c.MIDDLEPOINT_DRAGMOVE,{feature:e})}})),s.on("dragend",(function(){l.addMarkerDragState=!1,l._editor.dragControlPointMarkerState=!1,e.isDrawing=!1,l._editor._changeAllFeatureAllowPick(!0,l._editor.allowPickChangeMap);var t=e.getData();l.addCommand(t,e),e.setData(t,this._map,l._editor),l._editor.fire(c.MIDDLEPOINT_DRAGEND,{feature:e}),l._editor._featureEditor.changeMode({type:e.identificationCode.type,subType:e.identificationCode.subType,code:e.identificationCode.code,status:Z,id:e.identificationCode.id}),l._map.off("mousemove",l.mousemoveCallback)}))},g=0;g<o.length;g++)m()}}
/**
       * 初始化标号编辑点
       * @param {feature}    activePlot       标号feature
       */},{key:"initModifyPointsDom",value:function initModifyPointsDom(e){var t=this,i=e.getData().modifyPoints;i.map((function(r,n){var o=document.createElement("div");o.style.width="15px",o.style.height="15px",o.style.zIndex=100,// 这个写配置项变量，因为这个属性可能影响用户，比如用户的dom元素使用css定位，设置zIndex，如果小于100，控制点marker会显示在用户上面
o.style["background-image"]='url(\'data:image/svg+xml;charset=utf8, <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="15px" height="15px" viewBox="0 0 15 15" enable-background="new 0 0 15 15" xml:space="preserve">  <image id="image0" width="15" height="15" x="0" y="0" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPCAYAAAA71pVKAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAKTWlDQ1BQaG90b3Nob3AgSUNDIHByb2ZpbGUAAHjanVN3WJP3Fj7f92UPVkLY8LGXbIEAIiOsCMgQWaIQkgBhhBASQMWFiApWFBURnEhVxILVCkidiOKgKLhnQYqIWotVXDjuH9yntX167+3t+9f7vOec5/zOec8PgBESJpHmomoAOVKFPDrYH49PSMTJvYACFUjgBCAQ5svCZwXFAADwA3l4fnSwP/wBr28AAgBw1S4kEsfh/4O6UCZXACCRAOAiEucLAZBSAMguVMgUAMgYALBTs2QKAJQAAGx5fEIiAKoNAOz0ST4FANipk9wXANiiHKkIAI0BAJkoRyQCQLsAYFWBUiwCwMIAoKxAIi4EwK4BgFm2MkcCgL0FAHaOWJAPQGAAgJlCLMwAIDgCAEMeE80DIEwDoDDSv+CpX3CFuEgBAMDLlc2XS9IzFLiV0Bp38vDg4iHiwmyxQmEXKRBmCeQinJebIxNI5wNMzgwAABr50cH+OD+Q5+bk4eZm52zv9MWi/mvwbyI+IfHf/ryMAgQAEE7P79pf5eXWA3DHAbB1v2upWwDaVgBo3/ldM9sJoFoK0Hr5i3k4/EAenqFQyDwdHAoLC+0lYqG9MOOLPv8z4W/gi372/EAe/tt68ABxmkCZrcCjg/1xYW52rlKO58sEQjFu9+cj/seFf/2OKdHiNLFcLBWK8ViJuFAiTcd5uVKRRCHJleIS6X8y8R+W/QmTdw0ArIZPwE62B7XLbMB+7gECiw5Y0nYAQH7zLYwaC5EAEGc0Mnn3AACTv/mPQCsBAM2XpOMAALzoGFyolBdMxggAAESggSqwQQcMwRSswA6cwR28wBcCYQZEQAwkwDwQQgbkgBwKoRiWQRlUwDrYBLWwAxqgEZrhELTBMTgN5+ASXIHrcBcGYBiewhi8hgkEQcgIE2EhOogRYo7YIs4IF5mOBCJhSDSSgKQg6YgUUSLFyHKkAqlCapFdSCPyLXIUOY1cQPqQ28ggMor8irxHMZSBslED1AJ1QLmoHxqKxqBz0XQ0D12AlqJr0Rq0Hj2AtqKn0UvodXQAfYqOY4DRMQ5mjNlhXIyHRWCJWBomxxZj5Vg1Vo81Yx1YN3YVG8CeYe8IJAKLgBPsCF6EEMJsgpCQR1hMWEOoJewjtBK6CFcJg4Qxwicik6hPtCV6EvnEeGI6sZBYRqwm7iEeIZ4lXicOE1+TSCQOyZLkTgohJZAySQtJa0jbSC2kU6Q+0hBpnEwm65Btyd7kCLKArCCXkbeQD5BPkvvJw+S3FDrFiOJMCaIkUqSUEko1ZT/lBKWfMkKZoKpRzame1AiqiDqfWkltoHZQL1OHqRM0dZolzZsWQ8ukLaPV0JppZ2n3aC/pdLoJ3YMeRZfQl9Jr6Afp5+mD9HcMDYYNg8dIYigZaxl7GacYtxkvmUymBdOXmchUMNcyG5lnmA+Yb1VYKvYqfBWRyhKVOpVWlX6V56pUVXNVP9V5qgtUq1UPq15WfaZGVbNQ46kJ1Bar1akdVbupNq7OUndSj1DPUV+jvl/9gvpjDbKGhUaghkijVGO3xhmNIRbGMmXxWELWclYD6yxrmE1iW7L57Ex2Bfsbdi97TFNDc6pmrGaRZp3mcc0BDsax4PA52ZxKziHODc57LQMtPy2x1mqtZq1+rTfaetq+2mLtcu0W7eva73VwnUCdLJ31Om0693UJuja6UbqFutt1z+o+02PreekJ9cr1Dund0Uf1bfSj9Rfq79bv0R83MDQINpAZbDE4Y/DMkGPoa5hpuNHwhOGoEctoupHEaKPRSaMnuCbuh2fjNXgXPmasbxxirDTeZdxrPGFiaTLbpMSkxeS+Kc2Ua5pmutG003TMzMgs3KzYrMnsjjnVnGueYb7ZvNv8jYWlRZzFSos2i8eW2pZ8ywWWTZb3rJhWPlZ5VvVW16xJ1lzrLOtt1ldsUBtXmwybOpvLtqitm63Edptt3xTiFI8p0in1U27aMez87ArsmuwG7Tn2YfYl9m32zx3MHBId1jt0O3xydHXMdmxwvOuk4TTDqcSpw+lXZxtnoXOd8zUXpkuQyxKXdpcXU22niqdun3rLleUa7rrStdP1o5u7m9yt2W3U3cw9xX2r+00umxvJXcM970H08PdY4nHM452nm6fC85DnL152Xlle+70eT7OcJp7WMG3I28Rb4L3Le2A6Pj1l+s7pAz7GPgKfep+Hvqa+It89viN+1n6Zfgf8nvs7+sv9j/i/4XnyFvFOBWABwQHlAb2BGoGzA2sDHwSZBKUHNQWNBbsGLww+FUIMCQ1ZH3KTb8AX8hv5YzPcZyya0RXKCJ0VWhv6MMwmTB7WEY6GzwjfEH5vpvlM6cy2CIjgR2yIuB9pGZkX+X0UKSoyqi7qUbRTdHF09yzWrORZ+2e9jvGPqYy5O9tqtnJ2Z6xqbFJsY+ybuIC4qriBeIf4RfGXEnQTJAntieTE2MQ9ieNzAudsmjOc5JpUlnRjruXcorkX5unOy553PFk1WZB8OIWYEpeyP+WDIEJQLxhP5aduTR0T8oSbhU9FvqKNolGxt7hKPJLmnVaV9jjdO31D+miGT0Z1xjMJT1IreZEZkrkj801WRNberM/ZcdktOZSclJyjUg1plrQr1zC3KLdPZisrkw3keeZtyhuTh8r35CP5c/PbFWyFTNGjtFKuUA4WTC+oK3hbGFt4uEi9SFrUM99m/ur5IwuCFny9kLBQuLCz2Lh4WfHgIr9FuxYji1MXdy4xXVK6ZHhp8NJ9y2jLspb9UOJYUlXyannc8o5Sg9KlpUMrglc0lamUycturvRauWMVYZVkVe9ql9VbVn8qF5VfrHCsqK74sEa45uJXTl/VfPV5bdra3kq3yu3rSOuk626s91m/r0q9akHV0IbwDa0b8Y3lG19tSt50oXpq9Y7NtM3KzQM1YTXtW8y2rNvyoTaj9nqdf13LVv2tq7e+2Sba1r/dd3vzDoMdFTve75TsvLUreFdrvUV99W7S7oLdjxpiG7q/5n7duEd3T8Wej3ulewf2Re/ranRvbNyvv7+yCW1SNo0eSDpw5ZuAb9qb7Zp3tXBaKg7CQeXBJ9+mfHvjUOihzsPcw83fmX+39QjrSHkr0jq/dawto22gPaG97+iMo50dXh1Hvrf/fu8x42N1xzWPV56gnSg98fnkgpPjp2Snnp1OPz3Umdx590z8mWtdUV29Z0PPnj8XdO5Mt1/3yfPe549d8Lxw9CL3Ytslt0utPa49R35w/eFIr1tv62X3y+1XPK509E3rO9Hv03/6asDVc9f41y5dn3m978bsG7duJt0cuCW69fh29u0XdwruTNxdeo94r/y+2v3qB/oP6n+0/rFlwG3g+GDAYM/DWQ/vDgmHnv6U/9OH4dJHzEfVI0YjjY+dHx8bDRq98mTOk+GnsqcTz8p+Vv9563Or59/94vtLz1j82PAL+YvPv655qfNy76uprzrHI8cfvM55PfGm/K3O233vuO+638e9H5ko/ED+UPPR+mPHp9BP9z7nfP78L/eE8/sl0p8zAAAAIGNIUk0AAHolAACAgwAA+f8AAIDpAAB1MAAA6mAAADqYAAAXb5JfxUYAAABSSURBVHja7NOxDQAhDATBhRyLGmiDklwnbXwNyIQEpoQXkLLShRNeKIWvVjKbtUZHlemO706VGc0YHGTGiFz08MP/WIR0AkVI4eZVCwAA//8DAINkONqF15RoAAAAAElFTkSuQmCC" /></svg>',o.className="plot3DControlMarker";var s=new minemap.Marker(o,{offset:[-7.5,-15]});s.properties={index:n},s.setLngLat([r[0],r[1]]),
// 这里需要判断feature是layer还是primitive：决定marker高度
r[2]&&
// 这里和算法有关，当前的leaderText算出的点只有经度和维度
s.setAltitude(r[2]),s.addTo(t._map),s.setDraggable(!0),t.modifyPointsMarkers.push(s);var l=t;s.on("dragend",(function(){
// 控制点拖动结束事件
})),s.on("drag",(function(){
// 根据marker的位置和索引，更新经纬度
var t=this.getLngLat();i[this.properties.index]=new minemap.Math.Vector3(t.lng,t.lat,this.getAltitude()),
// 考虑下，笛卡尔坐标是不是需要
e.featureModifyPoints(e.getData(),this._map),e.setData(e.getData(),this._map,l._editor)})),s.on("dragstart",(function(){l.destroyRotateMarker()}))}))}
/**
       * 销毁标号feature的编辑点
       */},{key:"destroyHelpDom",value:function destroyHelpDom(){this.destroyControlPointsMarker(),this.destroyModifyPointsMarker(),this.destroyRotateMarker(),this.destroyMidMarker()}
/**
       * 销毁标号feature的控制点
       */},{key:"destroyControlPointsMarker",value:function destroyControlPointsMarker(){for(var e=0;e<this.controlPointsMarkers.length;e++)this.controlPointsMarkers[e].remove();this.controlPointsMarkers=[]}
/**
       * 销毁标号feature的编辑点
       */},{key:"destroyModifyPointsMarker",value:function destroyModifyPointsMarker(){for(var e=0;e<this.modifyPointsMarkers.length;e++)this.modifyPointsMarkers[e].remove();this.modifyPointsMarkers=[]}
/**
       * 销毁标号feature的旋转点
       */},{key:"destroyRotateMarker",value:function destroyRotateMarker(){for(var e=0;e<this.rotateMarkers.length;e++)this.rotateMarkers[e].remove();this.rotateMarkers=[]}
/**
       * 销毁标号feature的旋转点
       */},{key:"destroyMidMarker",value:function destroyMidMarker(){for(var e=0;e<this.midMarkers.length;e++)this.midMarkers[e].remove();this.midMarkers=[]}
/**
       * 重置标号feature的控制点位置
       * @param {feature}    feature    标号feature
       * @param {string}     type       标号feature是否贴地
       */},{key:"resetControlPoints",value:function resetControlPoints(e,t){var i=e.getData().controlPoints;if(this.controlPointsMarkers.length===i.length){var r,n,o,s,l,h=null!=e&&null!==(r=e.identificationCode)&&void 0!==r&&r.subType?null==e||null===(n=e.identificationCode)||void 0===n?void 0:n.subType:null==e||null===(o=e.identificationCode)||void 0===o?void 0:o.code;if(getUnitiveHeightByType({type:null==e||null===(s=e.identificationCode)||void 0===s?void 0:s.type,subType:h})&&e.children)if("altitude"===t){for(var u=-1/0,p=0;p<i.length;p++)i[p][2]>u&&(u=i[p][2]);for(var c=0;c<this.controlPointsMarkers.length;c++)this.controlPointsMarkers[c].setAltitude(u),i[c][2]=u;e.setData(e.getData(),this._map,this._editor)}else if(this._editor.demUrlArray.length>0||this._editor.tile3DUrlArray.length>0){for(var d=[],y=0;y<i.length;y++)d.push(i[y][0],i[y][1]);var f=setRequestParams({demUrlArray:this._editor.demUrlArray,tile3DUrlArray:this._editor.tile3DUrlArray,queryHeightUrl:this._editor.queryHeightUrl,positions:d,token:this._editor.token}),m=this._editor;getHeightAndUpdateControlPoints(f,{editor:m,plotFeature:m.selectedFeature,callback:m._controlPointsFeature.updateRequestHeight,noRedraw:!0,heightOffset:m.heightOffset})}else for(var g=0;g<i.length;g++){var v=this._map.queryDEMHeightByLngLat(i[g]).z;this.controlPointsMarkers[g].setAltitude(v)}else if(!getUnitiveHeightByType({type:null==e||null===(l=e.identificationCode)||void 0===l?void 0:l.type,subType:h})&&e.children)if("altitude"===t)for(var P=0;P<this.controlPointsMarkers.length;P++)this.controlPointsMarkers[P].setAltitude(i[P][2]);else if(this._editor.demUrlArray.length>0||this._editor.tile3DUrlArray.length>0){for(var _=[],w=0;w<i.length;w++)_.push(i[w][0],i[w][1]);var T=setRequestParams({demUrlArray:this._editor.demUrlArray,tile3DUrlArray:this._editor.tile3DUrlArray,queryHeightUrl:this._editor.queryHeightUrl,positions:_,token:this._editor.token}),k=this._editor;getHeightAndUpdateControlPoints(T,{editor:k,plotFeature:k.selectedFeature,callback:k._controlPointsFeature.updateRequestHeight,noRedraw:!0,heightOffset:k.heightOffset})}else for(var M=0;M<i.length;M++){var O=this._map.queryDEMHeightByLngLat(i[M]).z;this.controlPointsMarkers[M].setAltitude(O)}}}
/**
       * 设置选中标号贴三维场景和非贴情况下，marker更新
       */},{key:"updateRequestHeight",value:function updateRequestHeight(e){for(var t=0;t<e.heightArray.length;t++)this.editor._controlPointsFeature.controlPointsMarkers[t].setAltitude(e.heightArray[t])}
// 位置点转成marker对应位置和生成
},{key:"_positionsToMarker",value:function _positionsToMarker(e,t){var i,r=e.plotFeature,n=r.getData().controlPoints,o=[];
// 兼容请求和非请求数据
if(t)o=t;else for(var s=0;s<n.length;s++)o.push([n[s][0],n[s][1],e.heightArray[s]]);
// 修改指针
i=e.editor?e.editor._controlPointsFeature:this,o.map((function(e,t){var s,l=document.createElement("div");
// 这里需要判断是是不是正多边形，是的话，只显示开始和结束控制点就可以了
if(l.style.width="15px",l.style.height="15px",l.style.zIndex=100,// 这个写配置项变量，因为这个属性可能影响用户，比如用户的dom元素使用css定位，设置zIndex，如果小于100，控制点marker会显示在用户上面
l.style["background-image"]='url(\'data:image/svg+xml;charset=utf8, <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="15px" height="15px" viewBox="0 0 15 15" enable-background="new 0 0 15 15" xml:space="preserve">  <image id="image0" width="15" height="15" x="0" y="0" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA8AAAAPAgMAAABGuH3ZAAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JQAAgIMAAPn/AACA6QAAdTAAAOpgAAA6mAAAF2+SX8VGAAAACVBMVEUAAAAA/wD///9JuQheAAAAAWJLR0QCZgt8ZAAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAAd0SU1FB+QKFwsENI/yWuMAAAATSURBVAjXY2AAAdHQ0ACKCBAAAP/sDcTr0/voAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIwLTEwLTIzVDExOjA0OjUyKzAzOjAwELdRqwAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMC0xMC0yM1QxMTowNDo1MiswMzowMGHq6RcAAAAASUVORK5CYII=" /></svg>',l.className="plot3DControlMarker","regularPolygon"!==(null===(s=r._options)||void 0===s?void 0:s.subType)||0===t||t===o.length-1){var h=new minemap.Marker(l,{offset:[-7.5,-15]});h.properties={index:t},h.setLngLat([e[0],e[1]]),
// 这里需要判断feature是layer还是primitive：决定marker高度
h.setAltitude(e[2]),h.addTo(i._map),h.setDraggable(!0),i.controlPointsMarkers.push(h);var u=i;h.on("dragstart",(function(){
// 先后顺序的问题，marker是先drag后move导致数据没变,所以每次dragStart清空
u.markerMousemovePosition=null,u.destroyMidMarker(),u.destroyRotateMarker(),u._editor._changeAllFeatureAllowPick(!1),
// 绑定鼠标移动是为了获取鼠标的像素点求取真实位置
u._map.on("mousemove",u.mousemoveCallback);for(var e=0;e<u.controlPointsMarkers.length;e++)u.controlPointsMarkers[e]._element.style.opacity=0;u._editor.dragControlPointMarkerState=!0,u._editor.fire(c.CONTROLPOINT_DRAGSTART,{feature:r})})),h.on("drag",(function(){
// 根据marker的位置和索引，更新经纬度
var e=u.markerMousemovePosition;if(e){this.setLngLat([e[0],e[1]]),this.setAltitude(e[2]),n[this.properties.index]=e;
// 解决动画播放后，修改控制点不动
var t=r.getData();t.controlPoints=n,r.isDrawing=!0,r.setData(t,this._map,u._editor),u._editor.fire(c.CONTROLPOINT_DRAGMOVE,{feature:r})}})),h.on("dragend",(function(){var e,t,i,n;u._editor.dragControlPointMarkerState=!1,r.isDrawing=!1,u._editor.fire(c.CONTROLPOINT_DRAGEND,{feature:r}),u._editor._changeAllFeatureAllowPick(!0,u._editor.allowPickChangeMap);
// 判断是不是贴地，是贴地的情况，则需要重新计算位置点的高程
var o=null!=r&&null!==(e=r.identificationCode)&&void 0!==e&&e.subType?null==r||null===(t=r.identificationCode)||void 0===t?void 0:t.subType:null==r||null===(i=r.identificationCode)||void 0===i?void 0:i.code;if(getUnitiveHeightByType({type:null==r||null===(n=r.identificationCode)||void 0===n?void 0:n.type,subType:o})&&r.children){for(
// 同时考虑是不是贴地，是贴地就是用到真实高度，不用修改，不是的话，修改高度
var s=!1,l=0;l<r.children.length;l++){var h;"altitude"===(null===(h=r.children[l])||void 0===h||null===(h=h.minemapInstance)||void 0===h||null===(h=h.style)||void 0===h?void 0:h.displayMode)&&(s=!0)}var p=r.getData().controlPoints;if(s){for(
// 计算最大高度
var d=-1/0,y=0;y<p.length;y++)p[y][2]>d&&(d=p[y][2]);for(var f=0;f<u.controlPointsMarkers.length;f++)u.controlPointsMarkers[f].setLngLat([p[f][0],p[f][1]]),u.controlPointsMarkers[f].setAltitude(d)}else u.markerMousemovePosition&&u.controlPointsMarkers[this.properties.index].setAltitude(u.markerMousemovePosition[2])}for(var m=0;m<u.controlPointsMarkers.length;m++)u.controlPointsMarkers[m]._element.style.opacity=1;u._editor.hasMidMarkerState&&u.initMidDom(r);var g=r.getData();u.addCommand(g,r),r.setData(g,this._map,u._editor,!0),u._map.off("mousemove",u.mousemoveCallback)}))}}))}
/**
       * 鼠标修改位置点和平移标号，记录数据
       *
       * @param data  标号的位置数据
       * @param feature 标号
       */},{key:"addCommand",value:function addCommand(e,t){
// 控制点
var i=featureDataClone(e),r=t._options;
// 样式
if(t.children){if(t.children.length){for(var n={},o=0;o<t.children.length;o++){var s=t.children[o];Object.assign(n,s.minemapInstance.style)}r.style=n}}else{var l={};Object.assign(l,t.minemapInstance.style),r.style=l}this._editor.history.addCommand(new f({type:2,action:0,positions:i,id:t.id,options:r}))}
/**
       *
       * 销毁要素控制点编辑类
       */},{key:"destroy",value:function destroy(){this._map.off("mousemove",this.mousemoveCallback),this.destroyHelpDom(),this.defaultRotateAngle=null,this.rotateCentetPoint=null,this.startRotateControlPoints=null,this.mousemoveCallback=null,this.midMarkers=[]}}])}(),mo=function(e){
/**
     *
     * @param {minemap.Map}    map    minemap的地图实例化对象
     * @param {{}} options
     * @param {style}  [options.style]   用户自定义标号样式
     *
     */
function Editor(e,t){var i;if(_classCallCheck(this,Editor),(i=_callSuper(this,Editor))._map=e,!i._map)throw new Error("初始化Plot3D.Editor失败！");
// 合并样式
return setDefaultStyleConfig(t.style),function setUrlAndOthers(e,t){t.urls?(t.urls.demUrlArray&&t.urls.demUrlArray instanceof Array?e.demUrlArray=t.urls.demUrlArray:e.demUrlArray=[],t.urls.tile3DUrlArray&&t.urls.tile3DUrlArray instanceof Array?e.tile3DUrlArray=t.urls.tile3DUrlArray:e.tile3DUrlArray=[],t.urls.queryHeightUrl?e.queryHeightUrl=t.urls.queryHeightUrl:e.queryHeightUrl="",t.urls.heightOffset?e.heightOffset=t.urls.heightOffset:e.heightOffset=[],t.urls.token?e.token=t.urls.token:e.token=""):(e.demUrlArray=[],e.tile3DUrlArray=[],e.queryHeightUrl="",e.heightOffset=[],e.token=""),t.throttleTime&&"number"==typeof t.throttleTime?e.throttleTime=t.throttleTime:e.throttleTime=150}(i,t),
// 用于存放鼠标选中或是编程标绘选中的feature
i.selectedFeature=null,i.allowPickChangeMap=new Map,
// 判断是不是拖动控制点marker,是的话触发mousemove，但是不走mousemove的里面处理
i.dragControlPointMarkerState=!1,
// 判断是不是地图平移，是的话，不触发mousemove事件
// this.mapMoving = false;
// 用于存放导入数据的显隐存储对象，在播放播放动画有判断的情况下，还原显示
i.importDataVisible=new Map,
// 用于记录鼠标拖动选中编号的位移点
i.startMovePoint=null,i.translationFeatureStatus=!1,
// 鼠标按下记录的信息，用于区分点击和mouseup、线新增点问题
i.mousedownInfo={},
// 判断二次点击选中标号是不是添加中间marker的标识
i.newAddMarkerState=!1,
// 判断平移和拖拽是不是显示中间点
i.hasMidMarkerState=!1,i._history=new y({editor:i}),i._dataWriter=new s({history:i._history,map:i._map,editor:i}),i._dataReader=new o({history:i._history,map:i._map,editor:i}),i._featureEditor=new Ve({history:i._history,map:i._map,editor:i}),i._featureRenderer=new He({history:i._history,map:i._map,editor:i,featureEditor:i._featureEditor}),i._controlPointsFeature=new fo({map:i._map,editor:i}),i._animationCollection=new yo({map:i._map,editor:i}),
// 用于管理标绘的pointPrimitive
i.pointPrimitiveCollection=e.addPrimitive(new minemap.PointPrimitiveCollection),
//渲染更新的触发，来源是history
i._evt_callback_render_=function(){i._featureRenderer.render()},i.on(c.NEED_RENDER,i._evt_callback_render_),
// 节流函数
i._throttle=function(e){return function(){var t=this,i=arguments;requestAnimationFrame((function(){e.apply(t,i)}))}},
// 鼠标移动回调事件
i._evt_callback_mousemove_=i._throttle((function(e){if(!i.dragControlPointMarkerState)if(i._featureEditor.isEditing())i._featureEditor.onMove(e);else if(i._queryFeaturesByMouseEvent(i._map,e).length>0?i._map.setCursor("pointer"):i._map.setCursor(),i.startMovePoint){
// 判断当前是不是在平移状态
var t=i._map.getPositionByGPUPick(e.point,{ignoreNoneAllowPick:!0}),r=t.x-i.startMovePoint.x,n=t.y-i.startMovePoint.y;
// 计算平移的差值,当前只考虑经纬度，需要考虑高度的话，计算moveHeight
if(0!==r&&0!==n){for(var o=[],s=i.selectedFeature.getData(),l=0;l<s.controlPoints.length;l++)s.controlPoints[l][0]+=r,// 这里用数组的第0位，不用.x是因为数据导入导出转成数组了
s.controlPoints[l][1]+=n,o.push(s.controlPoints[l][0],s.controlPoints[l][1]);i.selectedFeature.setData(s,i._map,i),i.translationFeatureStatus=!0}i.startMovePoint=t,i._controlPointsFeature.destroyHelpDom()}}),i.throttleTime),e.on(c.MOUSEMOVE,i._evt_callback_mousemove_),
//地图双击监听
i._evt_callback_dblclick_=function(){i._featureEditor.isEditing()},e.on(c.DBLCLICK,i._evt_callback_dblclick_),
//地图右键监听
i._evt_callback_contextmenu_=function(e){i._featureEditor.isEditing()&&i._featureEditor.onContextMenu(e)},e.on(c.CONTEXTMENU,i._evt_callback_contextmenu_),
//鼠标抬起事件
i._evt_callback_mouseup_=function(e){var t={point:[e.point.x,e.point.y],time:(new Date).getTime()};if(isClick(i.mousedownInfo,t)){if(
// 判断只是点击选中标号的第二次
i.startMovePoint&&i._featureEditor._enableMapInteract(),i._featureEditor.isEditing())i._controlPointsFeature.destroyHelpDom(),i._featureEditor.onClick(e);else{
//todo 进行要素查询，需要限制频率
var r=i._queryFeaturesByMouseEvent(i._map,e);
// 这里需要加一层过滤，因为marker的选中相当于dom元素的click事件绑定，一旦最开始绑定事件，设置不可选中，不返回选中数据即可
if(r.length>0){var n=r[0].identificationCode;i.setSelectFeature(n)}else
// 因为不知道上次是否有选中，所以销毁选中
i.newAddMarkerState?i.newAddMarkerState=!1:(i.cancelSelectFeature(),i.fire(c.UNSELECTED,{feture:void 0}))}i.startMovePoint=!1,i.translationFeatureStatus=!1}else if(!i._featureEditor.isEditing()&&i.startMovePoint&&(i._featureEditor._enableMapInteract(),i.startMovePoint=null,i.translationFeatureStatus)){if(i.demUrlArray.length>0||i.tile3DUrlArray.length>0){for(var o=i.selectedFeature.data.controlPoints,s=[],l=0;l<o.length;l++)s.push(o[l][0]),s.push(o[l][1]);var h=setRequestParams({demUrlArray:i.demUrlArray,tile3DUrlArray:i.tile3DUrlArray,queryHeightUrl:i.queryHeightUrl,positions:s,token:i.token}),u=i;getHeightAndUpdateControlPoints(h,{editor:u,plotFeature:u.selectedFeature,callback:u._requestPositionCallback,heightOffset:u.heightOffset})}else{i.hasMidMarkerState?i._controlPointsFeature.initHelpDom(i.selectedFeature,!0):i._controlPointsFeature.initHelpDom(i.selectedFeature);
// 平移记录
var p=i.selectedFeature.getData();i._controlPointsFeature.addCommand(p,i.selectedFeature),i.fire(c.TRANSLATION_END,{feature:i.selectedFeature})}i.translationFeatureStatus=!1}},e.on(c.MOUSEUP,i._evt_callback_mouseup_),
//鼠标按下事件
i._evt_callback_mousedown_=function(e){
// e.originalEvent.target判断是不是控制点的div
if(i.mousedownInfo={point:[e.point.x,e.point.y],time:(new Date).getTime()},!(e.originalEvent.target.className.indexOf("plot3DControlMarker")>-1||e.originalEvent.target.className.indexOf("plot3DMidMarker")>-1)&&!i._featureEditor.isEditing()&&i.selectedFeature){var t=i._queryFeaturesByMouseEvent(i._map,e);
// 判断唯一标识id，是不是相等
t[0]&&i.selectedFeature.identificationCode.id===t[0].identificationCode.id&&(i.startMovePoint=i._map.getPositionByGPUPick(e.point,{ignoreNoneAllowPick:!0}),i.translationFeatureStatus=!1,i._featureEditor._disableMapInteract())}},e.on(c.MOUSEDOWN,i._evt_callback_mousedown_),
//按键按下事件
i._evt_callback_keydown_=function(){},e.on(c.KEYDOWN,i._evt_callback_keydown_),
//按键抬起事件
i._evt_callback_keyup_=function(e){i._featureEditor.onKeyUp(e)},e.on(c.KEYUP,i._evt_callback_keyup_),
// this._evt_callback_mapmovestart_ = (e) => {
//   this.mapMoving = true;
// };
// map.on(EventType.MAPMOVESTART, this._evt_callback_mapmovestart_);
// this._evt_callback_mapmoveend_ = (e) => {
//   this.mapMoving = false;
// };
// map.on(EventType.MAPMOVEEND, this._evt_callback_mapmoveend_);
i._evt_callback_zoom_=function(){for(var e=i.history._dataStore.getAllFeatureInstances(),t=0;t<e.length;t++){var r=e[t];
// 重绘箭头固定大小和引线文本的文字
if("curveArrow"===r.options.subType||31300===r.options.code){var n=r.getData();r.isDrawing=!0,r.setData(n,i._map,i),r.isDrawing=!1}}},e.on(c.ZOOM,i._evt_callback_zoom_),i}
/**
     * 获取history对象
     *
     * @return {History}
     */return _inherits(Editor,e),_createClass(Editor,[{key:"history",get:function get(){return this._history}
/**
       * 获取feature editor
       *
       * @return {FeatureEditor}
       */},{key:"featureEditor",get:function get(){return this._featureEditor}
/**
       * 获取渲染执行器
       *
       * @return {FeatureRenderer}
       */},{key:"featureRenderer",get:function get(){return this._featureRenderer}
/**
       * 获取数据写入器
       *
       * @return {DataWriter}
       */},{key:"dataWriter",get:function get(){return this._dataWriter}
/**
       * 获取数据读取器
       *
       * @return {DataReader}
       */},{key:"dataReader",get:function get(){return this._dataReader}
/**
       * 切换绘制模式
       * @param {{}} options
       * @param {string}                        options.type                            标绘符号类型
       * @param {string}                        options.subType                         标号名称类型
       * @param {string}                        options.code                            标绘符号编码
       * @param {style}                         [options.style = {}]                    标绘符号样式
       * @param {string}                        [options.id]                            标绘对象的唯一标识
       */},{key:"changeMode",value:function changeMode(e){this.disactivate(),// 在绘制过程中，开始绘制其他标号，需要取消绘制
this._featureEditor.changeMode(e),this.fire(c.DRAW_START,{feature:this._featureEditor._feature})}
/**
       * 取消绘制
       */},{key:"disactivate",value:function disactivate(){this._featureEditor.destroy()}
/**
       * 导出数据
       *  @returns {Object} 插件自定义导出数据对象
       */},{key:"export",value:function _export(){return this._dataWriter.write(this.history.dataStore.getAllFeatureInstances())}
/**
       * 导入数据
       * @param {object} data  符合插件自定义的数据对象
       * @param {function} callback  导入数据完成，包括gltf在地图上加载完成
       * @param {boolean} allHidden  导入数据是不是全部不显示
       */},{key:"import",value:function _import(e,t,i){this._dataReader.read(e,t,i)}
/**
       * 更新选中标号样式
       * @param {Object} style   选中编号的某一样式：比如颜色，style写成{color: "red"}
       * @param {feature} feature 标号的feature对象，如果不传，则取选中标号的feature
       */},{key:"updateSelectedFeatureStyle",value:function updateSelectedFeatureStyle(e,t){var i=t||this.selectedFeature;if(i)for(var r in e){var n,o,s={};s[r]=e[r],
// 这里需要在加判断，是不是选中feature，不是的话，不需要更新marker的高度，所以需要feature是不是传入，同时feature是不是selectedFeature
t&&(null==t||null===(n=t.identificationCode)||void 0===n?void 0:n.id)!==(null===(o=this.selectedFeature)||void 0===o||null===(o=o.identificationCode)||void 0===o?void 0:o.id)||"displayMode"===r&&
// let controlPoints = selectedFeature.getData().controlPoints;
this._controlPointsFeature.resetControlPoints(i,s[r]),i.updateStyle(s,this)}else console.error("请选中标号设置属性或是传入标号的feature")}
/**
       * 设置编程标绘选中标号
       * @param {IdentificationCode} identificationCode   feature对象的识别码identificationCode
       */},{key:"setSelectFeature",value:function setSelectFeature(e){this._featureEditor.changeMode({type:e.type,subType:e.subType,code:e.code,status:Z,id:e.id}),this.fire(c.SELECTED,{feature:this.selectedFeature})}
/**
       * 取消选中
       *
       */},{key:"cancelSelectFeature",value:function cancelSelectFeature(){this.selectedFeature=null,this._controlPointsFeature.destroyHelpDom()}
/**
       * 获取选中标号
       * @returns feature
       */},{key:"getSelectedFeature",value:function getSelectedFeature(){return this.selectedFeature}
/**
       * 删除标号
       * @param {String} id   feature对象的唯一id
       */},{key:"removeFeatureById",value:function removeFeatureById(e){var t;this.history.dataStore.removeFeatureInstanceById(e),this.selectedFeature&&e===(null===(t=this.selectedFeature)||void 0===t||null===(t=t.identificationCode)||void 0===t?void 0:t.id)&&(this._controlPointsFeature.destroyHelpDom(),this.selectedFeature=null),
// 渲染，
this._featureRenderer.render()}
/**
       * 删除所有标号
       * @param {Function} callback   回调函数
       */},{key:"removeAllFeature",value:function removeAllFeature(e){this.cancelSelectFeature(),this.history.dataStore.destroy(this._map),isFunction$3(e)&&e()}
/**
       *  通过id获取标绘的feature
       * @param {String} id   feature对象的唯一id
       * @returns feature
       */},{key:"getFeatureById",value:function getFeatureById(e){return this.history._dataStore.getFeatureInstancesById(e)}
/**
       * 鼠标查询绘制feature
       * @param {minemap.Map} map   地图实例化对象
       * @param {event} e     event对象
       */},{key:"_queryFeaturesByMouseEvent",value:function _queryFeaturesByMouseEvent(e,t){for(var i=this.history.dataStore.getAllLayerByFeatureInstances(),r=
/**
   * 通过屏幕像素点进行地图选中的要素数据查询
   *
   * @param {minemap.Map}                            map                        minemap的实例化对象
   * @param {{x: number, y: number}}                 point                      传入的屏幕查询点
   * @param {{}}   options
   * @param {Array<string>}                          options.layers             要查询的图层
   * @param {boolean}                                options.modelPick          是否要进行三维查询
   *
   * @return {{layers:Array<minemap.Layer>,primitives:Array<Primitive>}}
   */
function queryFeaturesByPoint(e,t){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{modelPick:!0},r={layers:[],primitives:[]};if(defined(i.layers)&&i.layers.length>0){var n=e.queryRenderedFeatures(t,{layers:i.layers});r.layers=n}if(i.modelPick){var o=e.getFeatureByGPUPick(t);o&&!o.isSymbolData&&
//避免symbol的带进来
r.primitives.push(o)}return r}(e,t.point,{layers:i,modelPick:!0}),n=[],o=0;o<r.primitives.length;o++){var s,l=getSceneModelByPrimitive(r.primitives[o]);
// 需要考虑兼容gltf，所以查询的primitive需要找到对用的gltf
// 兼容查询到3dTiles，则继续
null!=l&&null!==(s=l.properties)&&void 0!==s&&null!==(s=s.identificationCode)&&void 0!==s&&s.id&&n.push(this.history.dataStore.getFeatureInstancesById(l.properties.identificationCode.id))}for(var h=0;h<r.layers.length;h++){var u=void 0;r.layers[h].properties?u=JSON.parse(r.layers[h].properties.identificationCode).id:r.layers[h].feature.properties&&(u=r.layers[h].feature.properties.identificationCode.id),n.push(this.history.dataStore.getFeatureInstancesById(u))}return n}
/**
       * 修改所有标号的allowPick,便于标绘在绘制和平移的时候，查询到标绘的高度
       * @param {boolean} bool   选中布尔值
       */},{key:"_changeAllFeatureAllowPick",value:function _changeAllFeatureAllowPick(e,t){if(e&&t){
// 便利Map对象，设置
var i,r=_createForOfIteratorHelper(t.keys());try{for(r.s();!(i=r.n()).done;){var n=i.value,o=this._map.getPrimitiveById(n);if(o)o.allowPick=t.get(n);else{var s=this._map.getSceneComponent(n);s&&(s.allowPick=t.get(n))}}}catch(e){r.e(e)}finally{r.f()}t.clear()}else for(var l=this.history._dataStore.getAllFeatureInstances(),h=0;h<=l.length-1;h++){var u=l[h];if(u.children)for(var p=0;p<=u.children.length-1;p++){var c,d,y,f=u.children[p],m=null==f||null===(c=f.minemapInstance)||void 0===c?void 0:c.type;if("polylinePrimitive"===m||"polygonPrimitive"===m||"billboard"===m){if(f&&null!==(d=f.minemapInstance)&&void 0!==d&&d.style&&null!==(y=f.minemapInstance)&&void 0!==y&&y.primitive){var g,v,P=null===(g=f.minemapInstance)||void 0===g||null===(g=g.primitive)||void 0===g?void 0:g.id;if(!P)continue;var _=null===(v=f.minemapInstance)||void 0===v||null===(v=v.style)||void 0===v?void 0:v.allowPick;this.allowPickChangeMap.set(P,_),f.minemapInstance.primitive.allowPick=e}}else if("wallPrimitive"===m){var w,T,k;if(!f.minemapInstance.primitive)continue;var M=null===(w=f.minemapInstance)||void 0===w||null===(w=w.primitive)||void 0===w?void 0:w.id,O=null===(T=f.minemapInstance)||void 0===T||null===(T=T.style)||void 0===T?void 0:T.allowPick;if(!M)continue;var S=null===(k=f.minemapInstance)||void 0===k||null===(k=k.outlinePrimitive)||void 0===k?void 0:k.id;this.allowPickChangeMap.set(M,O),this.allowPickChangeMap.set(S,O),f.minemapInstance.primitive.allowPick=e,f.minemapInstance.outlinePrimitive.allowPick=e}else if("gltf"===m){var I,C,A=null===(I=f.minemapInstance)||void 0===I||null===(I=I.sceneComponent)||void 0===I?void 0:I.id;if(!A)continue;var D=null===(C=f.minemapInstance)||void 0===C?void 0:C.style.allowPick;this.allowPickChangeMap.set(A,D),f.minemapInstance.sceneComponent.allowPick=e}}else{var x,L,E=null==u||null===(x=u.minemapInstance)||void 0===x?void 0:x.type;if("polylinePrimitive"===E||"polygonPrimitive"===E||"billboard"===E){if(u&&null!==(L=u.minemapInstance)&&void 0!==L&&L.style&&u.minemapInstance.primitive){var R,B=u.minemapInstance.primitive.id;if(!B)continue;var V=null===(R=u.minemapInstance)||void 0===R?void 0:R.style.allowPick;this.allowPickChangeMap.set(B,V),u.minemapInstance.primitive.allowPick=e}}else if("wallPrimitive"===E){var H,N,U,G=null==u||null===(H=u.minemapInstance)||void 0===H||null===(H=H.primitive)||void 0===H?void 0:H.id;if(!G)continue;var W=null===(N=u.minemapInstance)||void 0===N||null===(N=N.style)||void 0===N?void 0:N.allowPick,j=null===(U=u.minemapInstance)||void 0===U||null===(U=U.outlinePrimitive)||void 0===U?void 0:U.id;this.allowPickChangeMap.set(G,W),this.allowPickChangeMap.set(j,W),u.minemapInstance.primitive.allowPick=e,u.minemapInstance.outlinePrimitive.allowPick=e}else if("gltf"===E){var $,z,q=null==u||null===($=u.minemapInstance)||void 0===$||null===($=$.sceneComponent)||void 0===$?void 0:$.id;if(!q)continue;var Y=null===(z=u.minemapInstance)||void 0===z?void 0:z.style.allowPick;this.allowPickChangeMap.set(q,Y),u.minemapInstance.sceneComponent.allowPick=e}}}}
/**
       * 地图二三维场景切换，对应标号高度变化
       * @param {{}} options
       * @param {boolean}  planeScene   二维场景，true，没有demo和3dtiles,将高程位置点高程全部设置0，false: 有三维场景物体
       */},{key:"changeScene",value:function changeScene(e){
// 切换的时候，因为高度变化，所以如果有选中的话，控制点需要重新标识
if(!0===(null==e?void 0:e.planeScene)){for(
// 存一份数据，便于获取在转换成三维场景时，查不到数据的情况
var t=this.history._dataStore.getAllFeatureInstances(),i=0;i<t.length;i++){var r,n=t[i],o=null==n||null===(r=n.data)||void 0===r?void 0:r.controlPoints;if(o){for(var s=0;s<o.length;s++)o[s][2]=0;n.setData(n.data,this._map,this)}}this.selectedFeature&&(
// 解决选中标识点高度不对问题
this._controlPointsFeature.destroyHelpDom(),this._controlPointsFeature.initHelpDom(this.selectedFeature,!1,!0))}else if(!1===(null==e?void 0:e.planeScene)&&(this.demUrlArray.length||this.tile3DUrlArray.length)){for(var l=this.history._dataStore.getAllFeatureInstances(),h=[],u=0;u<l.length;u++)
// const data = features[i].data;
for(var p=l[u],c=0;c<p.data.controlPoints.length;c++)h.push(p.data.controlPoints[c][0],p.data.controlPoints[c][1]);if(h.length>0){var d=setRequestParams({demUrlArray:this.demUrlArray,tile3DUrlArray:this.tile3DUrlArray,queryHeightUrl:this.queryHeightUrl,positions:h,token:this.token}),y=this,f={editor:y,heightOffset:y.heightOffset};this.selectedFeature&&(
// 解决选中标识点高度不对问题
f.callback=y._planeSceneChangeSelectMarker),getHeightAndUpdateControlPoints(d,f)}}}
/**
       * 修改设置绘制标号的默认样式
       * @param {{}} options 样式对象：分别对应点、线、面、wall的样式,参考初始化edit传入的options
       */},{key:"changeDefaultStyleConfig",value:function changeDefaultStyleConfig(e){setDefaultStyleConfig(e.style)}
/**
       * 设置标绘插件要关联的dem地址
       * @param {array} demUrlArray
       */},{key:"setDemUrlArray",value:function setDemUrlArray(e){this.demUrlArray=e}
/**
       * 获取标绘插件关联的dem地址
       * @return {array}
       */},{key:"getDemUrlArray",value:function getDemUrlArray(){return this.demUrlArray}
/**
       * 设置标绘插件要关联的dem地址
       * @param {array} tile3DUrlArray
       */},{key:"setTile3DUrlArray",value:function setTile3DUrlArray(e){this.tile3DUrlArray=e}
/**
       * 获取标绘插件关联的dem地址
       * @return {array}
       */},{key:"getTile3DUrlArray",value:function getTile3DUrlArray(){return this.tile3DUrlArray}
/**
       * 设置标绘插件查询高度的url
       * @param {string} url
       */},{key:"setQueryHeightUrl",value:function setQueryHeightUrl(e){this.queryHeightUrl=e}
/**
       * 获取标绘插件查询高度的url
       * @return {array}
       */},{key:"getQueryHeightUrl",value:function getQueryHeightUrl(){return this.queryHeightUrl}
/**
       * 设置标绘插件中,用户设置3D TIles的高度偏差
       * @param {array} heightOffset
       */},{key:"setHeightOffset",value:function setHeightOffset(e){this.HeightOffset=e}
/**
       * 获取标绘插件中,用户设置3D Tils的高度偏差
       * @return {array}
       */},{key:"getHeightOffset",value:function getHeightOffset(){return this.HeightOffset}
/**
       * 用户设置的请求验证
       * @param {string} token
       */},{key:"setToken",value:function setToken(e){this.token=e}
/**
       * 获取用户设置的请求验证
       * @return {string}
       */},{key:"getToken",value:function getToken(){return this.token}
/**
       * 批量修改标号的属性
       * @param {array<string>} arrayId 标号的唯一标识组合成的数组
       * @param {array<style>} arrayStyle   标号属性数组， 标号属性数组和标号唯一Id组成的数组，是一一对应关系
       */},{key:"batchChangeStyle",value:function batchChangeStyle(e,t){for(var i=0;i<e.length;i++){var r=e[i],n=this.getFeatureById(r);this.updateSelectedFeatureStyle(t[i],n)}}
/**
       * @private
       * 选中标号，平移结束，请求位置点高度的回调
       */},{key:"_requestPositionCallback",value:function _requestPositionCallback(e){
// 这里必须是最后一次的请求结果，才重新显示选中标识
e.editor._controlPointsFeature.destroyHelpDom(),e.editor.hasMidMarkerState?e.editor._controlPointsFeature.initHelpDom(e.plotFeature,!0):e.editor._controlPointsFeature.initHelpDom(e.plotFeature);var t=e.plotFeature.getData();e.editor._controlPointsFeature.addCommand(t,e.plotFeature),e.editor.fire(c.TRANSLATION_END,{feature:e.plotFeature})}
/**
       * @private
       * 场景切换后，选中标号的标识需要更新
       */},{key:"_planeSceneChangeSelectMarker",value:function _planeSceneChangeSelectMarker(e){e.editor._controlPointsFeature.destroyHelpDom(),e.editor._controlPointsFeature.initHelpDom(e.editor.selectedFeature)}
/**
       * 撤销上一步操作
       */},{key:"undo",value:function undo(){var e=this.history,t=e.undoCommand();if(t)if(1===t.getType()){var i="";if(t.getOptions()){var r;if(this.selectedFeature)i=null===(r=this.selectedFeature)||void 0===r?void 0:r.id;this.removeFeatureById(t.id)}
// 从history中取出上一个记录
var n=e.commands[e.cursor];if(n){var o=n.options;if(o)if(!this.getFeatureById(n.id)){var s=clone$1(n.getPositions());this.changeMode(o),this._featureEditor.mode._feature.setData(s,this._map,this,!0),this._featureEditor.mode.changeFinishDraw(),this._featureEditor.changeState(),
// 渲染
this._featureRenderer.render(),i===n.id&&this._featureEditor.changeMode({type:o.identificationCode.type,subType:o.identificationCode.subType,code:o.identificationCode.code,status:Z,id:o.identificationCode.id})}}}else if(2===t.getType())
// 这里如果两个标号交互操作控制点，需要考虑:撤回不一定按照顺序，是按照相同的最近id，
for(var l=this.getFeatureById(t.id),h=e.cursor;h>=0;h--)if(e.commands[h].id===t.id){var u,p=clone$1(e.commands[h].getPositions()),c=clone$1(e.commands[h].getOptions());if(p)l.setData(p,this._map,this,!0),(null===(u=this.selectedFeature)||void 0===u?void 0:u.id)===t.id&&(this.cancelSelectFeature(),this._featureEditor.changeMode({type:c.identificationCode.type,subType:c.identificationCode.subType,code:c.identificationCode.code,status:Z,id:c.identificationCode.id}));break}}
/**
       * 重做上一步操作
       */},{key:"redo",value:function redo(){var e=this.history,t=e.redoCommand();if(t)if(1===t.getType()){var i=null;if(t.getOptions()){var r;if(this.selectedFeature)i=null===(r=this.selectedFeature)||void 0===r?void 0:r.id;this.removeFeatureById(t.id)}
// 从history中取出上一个记录
var n=e.commands[e.cursor];if(n){var o=n.options;if(o){var s=clone$1(n.getPositions());this.changeMode(o),this._featureEditor.mode._feature.setData(s,this._map,this,!0),this._featureEditor.mode.changeFinishDraw(),this._featureEditor.changeState(),
// 渲染
this._featureRenderer.render(),i===n.id&&this._featureEditor.changeMode({type:o.identificationCode.type,subType:o.identificationCode.subType,code:o.identificationCode.code,status:Z,id:o.identificationCode.id})}}}else if(2===t.getType()){var l,h=this.getFeatureById(t.id),u=clone$1(t.getPositions()),p=t.getOptions();if(h&&u)h.setData(u,this._map,this,!0),this.cancelSelectFeature(),(null===(l=this.selectedFeature)||void 0===l?void 0:l.id)===t.id&&this._featureEditor.changeMode({type:p.identificationCode.type,subType:p.identificationCode.subType,code:p.identificationCode.code,status:Z,id:p.identificationCode.id})}}
/**
       * 绘制完成的线，在选中状态下，设置继续绘制，会在结束点后继续绘制
       */},{key:"setContinueDrawLine",value:function setContinueDrawLine(){var e;if(this.selectedFeature&&"polyline"===(null===(e=this.selectedFeature)||void 0===e||null===(e=e._options)||void 0===e?void 0:e.subType)){this.disactivate();var t=this.selectedFeature.getData(),i=this.selectedFeature._options;this._featureEditor.setMode(i.identificationCode.type),this._featureEditor.changeStatus(i.identificationCode.type,Q),this._featureEditor.mode.count=t.controlPoints.length,this._featureEditor.mode._feature=this.getFeatureById(this.selectedFeature.id),this._featureEditor.mode._feature.isDrawing=!0,this._featureEditor.mode._feature.setData(t,this._map,this),this.cancelSelectFeature()}}
/**
       * 更加标号id，修改渲染顺序
       * @param {string} featureId 标号的唯一标识
       */},{key:"changeFeatureOrder",value:function changeFeatureOrder(e){var t=this.getFeatureById(e);if(null!=t&&t.children)for(var i=0;i<t.children.length;i++){var r=t.children[i].minemapInstance.primitive.id;this._map.changePrimitiveOrder(r)}else if(t){var n=t.minemapInstance.primitive.id;this._map.changePrimitiveOrder(n)}}
/**
       * 销毁插件
       */},{key:"destroy",value:function destroy(){this.off(c.NEED_RENDER,this._evt_callback_render_),this._map.off(c.MOUSEMOVE,this._evt_callback_mousemove_),this._map.off(c.CONTEXTMENU,this._evt_callback_contextmenu_),this._map.off(c.DBLCLICK,this._evt_callback_dblclick_),this._map.off(c.MOUSEDOWN,this._evt_callback_mousedown_),this._map.off(c.MOUSEUP,this._evt_callback_mouseup_),this._map.off(c.ZOOM,this._evt_callback_zoom_),this._map.off(c.MAPMOVESTART,this._evt_callback_mapmovestart_),this._map.off(c.MAPMOVEEND,this._evt_callback_mapmoveend_),this.history.destroy(),this._dataReader.destroy(),this._dataWriter.destroy(),this._featureEditor.destroy(),this._featureRenderer.destroy(),this._controlPointsFeature.destroy(),this._animationCollection.destroy(),this.selectedFeature=null,this.startMovePoint=null,this.allowPickChangeMap.clear(),this.allowPickChangeMap=void 0,this.translationFeatureStatus=null,this.mousedownInfo=null}}])}(u);return{Editor:mo,EventType:d,DrawModes:S,FeatureType:O,AnimationType:Ne}}));
