import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Button, Icon } from 'semantic-ui-react';
import { logout } from '../actions/auth';

const Auth = (props) => {
   const handleClick = () => {
    localStorage.removeItem('user')
    props.logout()
   };
   
   return (
      <div>
        <Button color='red' filled='true' size='large' icon
        onClick={handleClick}>
                <Icon name="log out"/>

            </Button>
      </div>
    );
  }

export default connect(null, { logout })(Auth)