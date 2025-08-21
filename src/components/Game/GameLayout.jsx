import {Component} from "react";
import Field from "../Field/Field.jsx";
import {Information} from "../Information/Information.jsx";

export class GameLayout extends Component {
    render() {
        const {currentPlayer, field, isGameEnded, isDraw, resetGame} = this.props;

        return (
            <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4'>
                <div className='w-full max-w-md bg-white p-6 md:p-8 rounded-2xl shadow-xl'>
                    <h1 className='text-3xl md:text-4xl font-bold mb-6 text-center text-gray-800'>The game</h1>

                    <Information currentPlayer={currentPlayer}
                                 isGameEnded={isGameEnded}
                                 isDraw={isDraw} />

                    <Field field={field}/>

                    <button onClick={resetGame}
                            className='w-full mt-6 px-6 py-3
                            bg-indigo-600 hover:bg-indigo-700
                            text-white text-lg font-semibold
                            rounded-xl shadow-md
                            transition-colors duration-300
                            focus:outline-none focus:ring-2 focus:ring-indigo-500'>
                        Reset Game
                    </button>
                </div>
            </div>
        )
    }
}