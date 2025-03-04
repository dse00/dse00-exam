'use client';

export default () => {
  return (
    <div>
      <input
        type='text'
        className='border'
        style={
          {
            fieldSizing: 'content',
            minWidth: '10px',
          } as any
        }
        defaultValue={'123'}
      />
    </div>
  );
};
