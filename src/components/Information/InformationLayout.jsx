import {Component} from "react";

export class InformationLayout extends Component {
    render() {
        const {currentPlayer, isGameEnded, isDraw} = this.props;

        let status;
        let statusClass = "mb-5 text-xl md:text-2xl font-bold text-center "

        if (isDraw) {
            status = "Ничья";
            statusClass += 'text-yellow-600'
        } else if (isGameEnded) {
            status = `Победа ${currentPlayer}`
            statusClass += currentPlayer === "X"
                ? "text-red-600"
                : "text-blue-600";;
        } else {
            status = `Ходит: ${currentPlayer}`;
            statusClass += "text-gray-700";
        }

        return <div className={statusClass}>{status}</div>
    }
}