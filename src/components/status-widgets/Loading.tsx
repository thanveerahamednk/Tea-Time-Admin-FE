import Backdrop from '@mui/material/Backdrop'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import React from 'react'

type Props = {
  status: boolean
}
export const Loading = ({ status }: Props): React.JSX.Element => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
    >
      <Backdrop
        sx={{
          color: '#fff',
          zIndex: (theme): number => Math.max.apply(Math, Object.values(theme.zIndex)) + 1
          // zIndex: (theme) => theme.zIndex.drawer + 1
        }}
        open={status}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </Box>
  )
}
