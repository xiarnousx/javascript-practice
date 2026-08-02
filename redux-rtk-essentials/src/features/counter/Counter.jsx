import { useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, incrementByAmount, selectCount, incrementAsync, selectStatus } from './counterSlice';


export function Counter() {
  const dispatch = useDispatch();
  const count = useSelector(selectCount);
  const status = useSelector(selectStatus);
  const incrementAmountRef = useRef(null);

  return (
    <div>
      <div>
        {status === 'loading' && <p>🔁 Loading...</p>}
        <h1>Counter: {count}</h1>
        <br /><br />
        <button
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
        >
          ➕
        </button>{' '}
        <button
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
          ➖
        </button>
        <br/><br/>
        <input type="number" placeholder="Enter a number" id="incrementAmount" ref={incrementAmountRef} />
        <button
          aria-label="Increment by amount"
          onClick={() => {
            const incrementAmount = Number(incrementAmountRef.current.value) || 0;
            dispatch(incrementByAmount(incrementAmount));
          }}
        >
          <b>№</b>
        </button>
        <br /> <br/>
        <button
          aria-label="Increment by async amount"
          onClick={() => dispatch(incrementAsync(1))}
        >
          ➕🗄️
        </button>{' '}
         <button
          aria-label="Decrement  by async amount"
          onClick={() => dispatch(incrementAsync(-1))}
        >
          ➖🗄️
        </button>
      </div>
    </div>
  );
}
