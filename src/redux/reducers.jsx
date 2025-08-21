import {MAKE_MOVE, RESET_GAME} from "./actions.jsx";

const initialState = {
    currentPlayer: "X",
    isGameEnded: false,
    isDraw: false,
    field: ['', '', '', '', '', '', '','','']
}

const WIN_PATTERNS = [
    [0,1,2], [3,4,5], [6, 7, 8], // гор
    [0,3,6], [1,4,7], [2, 5, 8], // вер
    [0,4,8], [2, 4, 6] // диг
]

const checkWinner = (field) => {
    for (const pattern of WIN_PATTERNS) {
        const [a,b,c] = pattern
        if (field[a] && field[a] === field[b] && field[a] === field[c]) {
            return field[a]
        }
    }
    return null
}

const checkDraw = (field) => {
    return field.every(cell => cell !== '')
}

export const gameReducer = (state = initialState, {type, payload}) => {
    switch (type) {
        case MAKE_MOVE:
            if (state.isGameEnded || state.field[payload] !== '') return state;

            const newField = [...state.field];
            newField[payload] = state.currentPlayer

            const winner = checkWinner(newField);
            if (winner) {
                return {
                    ...state,
                    field: newField,
                    isGameEnded: true
                }
            }

            const isDraw = checkDraw(newField);
            if (isDraw) {
                return {
                    ...state,
                    field: newField,
                    isGameEnded: true,
                    isDraw: true
                }
            }

            return {
                ...state,
                field: newField,
                currentPlayer: state.currentPlayer === "X" ? "0" : "X"
            }

        case RESET_GAME:
            return initialState;

        default:
            return state;
    }
}