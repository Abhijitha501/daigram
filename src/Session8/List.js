import React from 'react'

const List = () => {
    
    return (
    <div>
        <style>
            {`
            .head{
            color:red;
            text-align:center;
            }
            .list{
            color:gray;
            }
            `}
        </style>
        <h1 className='head'>Order List</h1>
        <ol className='list'>
            <li>student1</li>
            <li>Student1</li>
            <li>student1</li>
            <li>Student1</li>
            <li>Student1</li>
        </ol>
        <h1 className='head'>unOrder List</h1>
        <ul className='list'>
            <li>student2</li>
            <li>student2</li>
            <li>student2</li>
            <li>student2</li>
            <li>student2</li>
        </ul>

    
       
    </div>
  )
}

export default List