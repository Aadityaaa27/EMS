import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({ data, onTaskAction }) => {
    return (
        <div id='tasklist' className='h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-16'>
            {data.tasks.map((elem, idx) => {
                if (elem.active) {
                    return <AcceptTask key={idx} data={elem} onComplete={() => onTaskAction(idx, 'complete')} onFail={() => onTaskAction(idx, 'fail')} />
                }
                if (elem.newTask) {
                    return <NewTask key={idx} data={elem} onAccept={() => onTaskAction(idx, 'accept')} />
                }
                if (elem.completed) {
                    return <CompleteTask key={idx} data={elem} onReopen={() => onTaskAction(idx, 'reopen')} />
                }
                if (elem.failed) {
                    return <FailedTask key={idx} data={elem} onReopen={() => onTaskAction(idx, 'reopen')} />
                }

            })}
        </div>
    )
}

export default TaskList