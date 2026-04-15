import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
export default function Hello(props) {
    let [name, setName] = useState('Julie');
    function updateName() {
        let newName = prompt('What is your name?');
        setName(newName);
    }
    return (_jsxs("div", { children: [_jsx("h1", { children: name }), _jsx("button", { onClick: updateName, children: "Update name" })] }));
}
