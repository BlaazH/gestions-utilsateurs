import React from 'react'
import PropTypes from 'prop-types'
import { Outlet } from 'react-router-dom'

function Routes(props) {
  return (
    <main><Outlet/></main>
  )
}

Routes.propTypes = {}

export default Routes;
