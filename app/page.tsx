'use client';

import { useState } from 'react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const performAdvancedOperation = (func: string) => {
    const inputValue = parseFloat(display);
    let result: number;

    switch (func) {
      case 'sin':
        result = Math.sin(inputValue * Math.PI / 180);
        break;
      case 'cos':
        result = Math.cos(inputValue * Math.PI / 180);
        break;
      case 'tan':
        result = Math.tan(inputValue * Math.PI / 180);
        break;
      case 'log':
        result = Math.log10(inputValue);
        break;
      case 'ln':
        result = Math.log(inputValue);
        break;
      case 'sqrt':
        result = Math.sqrt(inputValue);
        break;
      case 'x²':
        result = inputValue * inputValue;
        break;
      default:
        return;
    }

    setDisplay(String(result));
    setWaitingForNewValue(true);
  };

  const Button = ({ onClick, className, children }: {
    onClick: () => void;
    className?: string;
    children: React.ReactNode;
  }) => (
    <button
      className={`h-14 rounded-lg font-semibold text-lg transition-colors hover:opacity-80 active:scale-95 ${className || 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'}`}
      onClick={onClick}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm">
        <div className="mb-4">
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 text-right">
            <div className="text-3xl font-mono text-gray-900 dark:text-gray-100 truncate">
              {display}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <Button onClick={clear} className="bg-red-500 text-white col-span-2">
            Clear
          </Button>
          <Button onClick={() => performOperation('/')} className="bg-orange-500 text-white">
            ÷
          </Button>
          <Button onClick={() => performOperation('*')} className="bg-orange-500 text-white">
            ×
          </Button>

          <Button onClick={() => performAdvancedOperation('sin')} className="bg-blue-500 text-white text-sm">
            sin
          </Button>
          <Button onClick={() => performAdvancedOperation('cos')} className="bg-blue-500 text-white text-sm">
            cos
          </Button>
          <Button onClick={() => performAdvancedOperation('tan')} className="bg-blue-500 text-white text-sm">
            tan
          </Button>
          <Button onClick={() => performOperation('-')} className="bg-orange-500 text-white">
            −
          </Button>

          <Button onClick={() => performAdvancedOperation('log')} className="bg-blue-500 text-white text-sm">
            log
          </Button>
          <Button onClick={() => performAdvancedOperation('ln')} className="bg-blue-500 text-white text-sm">
            ln
          </Button>
          <Button onClick={() => performAdvancedOperation('sqrt')} className="bg-blue-500 text-white text-sm">
            √
          </Button>
          <Button onClick={() => performOperation('+')} className="bg-orange-500 text-white">
            +
          </Button>

          <Button onClick={() => inputNumber('7')}>7</Button>
          <Button onClick={() => inputNumber('8')}>8</Button>
          <Button onClick={() => inputNumber('9')}>9</Button>
          <Button onClick={() => performAdvancedOperation('x²')} className="bg-blue-500 text-white text-sm">
            x²
          </Button>

          <Button onClick={() => inputNumber('4')}>4</Button>
          <Button onClick={() => inputNumber('5')}>5</Button>
          <Button onClick={() => inputNumber('6')}>6</Button>
          <Button onClick={() => performOperation('=')} className="bg-green-500 text-white row-span-2">
            =
          </Button>

          <Button onClick={() => inputNumber('1')}>1</Button>
          <Button onClick={() => inputNumber('2')}>2</Button>
          <Button onClick={() => inputNumber('3')}>3</Button>

          <Button onClick={() => inputNumber('0')} className="col-span-2">0</Button>
          <Button onClick={inputDecimal}>.</Button>
        </div>
      </div>
    </div>
  );
}
