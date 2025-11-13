// JavaScript source code
import React from 'react';
import ReactDOM from 'react-dom/client';

export function Card(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.phone}</p>
            <p>{props.email}</p>
        </div>
);
}