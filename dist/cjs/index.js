'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var React = require('react');

function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

var React__default = /*#__PURE__*/_interopDefaultLegacy(React);

/**
 * Render a tip tap JSON node and all its children
 * @param {TipTapNode} node JSON node to render
 * @param {NodeHandlers} handlers a handler for each node type
 * @returns tree of components as react elements
 */
function TipTapRender(props) {
    var node = props.node, mapping = props.handlers;
    // recursively render child content
    var children = [];
    node.content && node.content.forEach(function (child, ix) {
        children.push(React__default["default"].createElement(TipTapRender, { node: child, handlers: mapping, key: "".concat(child.type, "-").concat(ix) }));
    });
    // return empty if we are missing a handler for this type
    if (!(node.type in props.handlers)) {
        console.warn("missing type", node);
        return React__default["default"].createElement(React__default["default"].Fragment, null);
    }
    // render the handler for this type
    var Handler = mapping[node.type];
    return React__default["default"].createElement(Handler, { node: node }, children);
}

exports.TipTapRender = TipTapRender;
//# sourceMappingURL=index.js.map
