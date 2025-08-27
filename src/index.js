import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import Task from './Task2/Task';
import Parent from './Props/Parent';
import List from './Session8/List';
import Arrayitem from './Session8/Arrayitem';
import Inline from './TypesOfCss/Inline';
import Internal from './TypesOfCss/Internal';
import External from './TypesOfCss/External';
import Hooks2 from './HOOKS/Hooks2';
import Practice2 from './Materialui/Practice2';
import Practice1 from './Materialui/Practice1';
import Practice3 from './Materialui/Practice3';
import Task9 from './HOOKS/Task9';
import DummyApi from './Apihandling/DummyApi';

import Check  from './Check/Check';
import FormValidation from './FormValidation/FormValidation';
import ApiHandlings from './ApiHandlings/ApiHandlings';
import Sample from './Sample/Sample';
import { Login } from '@mui/icons-material';
import Counter from './Counter/Counter';





const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  
  <Counter/>
  
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
