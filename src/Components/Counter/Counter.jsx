
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, incrementByAmount } from '../../redux/features/counter/counterSlice';

const Counter = () => {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()

    const incrementHendel = () => {
        dispatch(increment())
    }
    const decrementHendel = () => {
        dispatch(decrement())
    }

    const fivekorebarbe = (number) => {
        dispatch(incrementByAmount(number))
    }


    return (
        <div className=' flex flex-col items-center justify-center min-h-screen bg-gray-100'>
            <h1 className=' text-3xl font-bold text-gray-400'>Redux Counter App</h1>
            <div>
                <button onClick={incrementHendel} className='font-bold text-2xl bg-green-600 hover:bg-green-300 px-3 mx-3'>+</button>
                <span>{count}</span>
                <button onClick={decrementHendel} className='font-bold text-2xl bg-green-600 hover:bg-green-300 px-3 mx-3'>-</button>

                <button onClick={() => fivekorebarbe(5)} className='font-bold text-2xl bg-green-600 hover:bg-green-300 px-3 mx-3'>5kore barao</button>
            </div>
        </div>
    );
};

export default Counter;