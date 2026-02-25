//Comparison operators
export const EQUALS = 'EQUALS'; 
export const NOT_EQUALS = 'NOT_EQUALS';
export const GREATER_THAN = 'GREATER_THAN';

export const LESS_THAN = 'LESS_THAN';
export const GREATER_THAN_OR_EQUAL = 'GREATER_THAN_OR_EQUAL';
export const LESS_THAN_OR_EQUAL = 'LESS_THAN_OR_EQUAL';

// Mapping of operator symbols to their corresponding operator types
export const operatorMapping = {
    '==': EQUALS,
    '!=': NOT_EQUALS,
    '>': GREATER_THAN,
    '<': LESS_THAN,
    '>=': GREATER_THAN_OR_EQUAL,
    '<=': LESS_THAN_OR_EQUAL
};
