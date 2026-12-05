import React from 'react';

const Button = ({ variant = 'primary', size, className = '', ...props }) => {
  const classes = ['button', `button--${variant}`, size && `button--${size}`, className]
    .filter(Boolean)
    .join(' ');
  return <button type="button" className={classes} {...props} />;
};

export default Button;
