import React from 'react'

function Alert(props) {
  return (
    /* Only render the div if props.alert is truthy (not null) */
    <>
    <div style={{height: '50px'}}>
      {props.alert && <div className={`alert alert-${props.alert.type} alert-success alert-dismissible fade show`} role="alert">
            <strong>{props.alert.type}</strong> {props.alert.msg}
        </div>}
    </div>  
    </>
  )
}

export default Alert
