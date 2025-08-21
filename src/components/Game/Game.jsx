import {Component} from "react";
import {GameLayout} from "./GameLayout.jsx";
import {resetGame} from "../../redux/actions.jsx";
import {connect} from "react-redux";

class GameSkeleton extends Component {
    render() {
        return <GameLayout {...this.props}/>
    }
}

const mapStateToProps = (state) => ({
    currentPlayer: state.currentPlayer,
    field: state.field,
    isGameEnded: state.isGameEnded,
    isDraw: state.isDraw
})

const mapDispatchToProps = (dispatch) => {
    return {
        resetGame: () => dispatch(resetGame()),
    }
}

export const Game = connect(mapStateToProps,mapDispatchToProps)(GameSkeleton)