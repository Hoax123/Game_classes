import {Component} from "react";
import {FieldLayout} from "./FieldLayout.jsx";
import {connect} from "react-redux";
import {makeMove} from "../../redux/actions.jsx";

export class Field extends Component {
    render() {
        return <FieldLayout field={this.props.field}
                            makeMove={this.props.makeMove}/>
    }
}

const mapStateToProps = (state) => ({
    field: state.field,
})

const mapDispatchToProps = (dispatch) => ({
    makeMove: (index) => dispatch(makeMove(index)),
})

export default connect(mapStateToProps, mapDispatchToProps)(Field);