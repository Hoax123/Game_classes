import {Component} from "react";

export class FieldLayout extends Component {
    render() {
        const {field, makeMove} = this.props;

        return (
            <div className='grid grid-cols-3 gap-3 md:gap-4 mb-6'>
                {field.map((cell, index) => (
                    <button key={index}
                            onClick={() => makeMove(index)}
                            disabled={cell !== ''}
                            className={`
                            w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32
                            flex items-center justify-center 
                            text-3xl md:text-4xl lg:text-5xl font-bold 
                            rounded-lg shadow-md transition-all
                            ${cell === 'X' ? 'bg-red-100 text-red-600' : ''}
                            ${cell === '0' ? 'bg-blue-100 text-blue-600' : ''}
                            ${cell === '' ?
                                'bg-gray-100 hover:bg-gray-200 active:scale-95' :
                                'opacity-90 cursor-default'}
                        `}>
                        {cell}
                    </button>
                ))}
            </div>
        )
    }
}