import {Component} from "react";
import {InformationLayout} from "./InformationLayout.jsx";
import {connect} from "react-redux";

export class Information extends Component {
    render() {
        return <InformationLayout {...this.props} />
    }
}

const mapStateToProps = (state) => ({
    currentPlayer: state.currentPlayer,
    isGameEnded: state.isGameEnded,
    isDraw: state.isDraw,
})

export default connect(mapStateToProps)(Information);