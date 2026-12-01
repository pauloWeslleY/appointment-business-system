import { Portal, Toaster } from '@chakra-ui/react'

import { appointmentNotificationToaster } from '../helpers/appointment-notification-toaster'
import AppointmentNotificationToast from './appointment-notification-toast'

const AppointmentNotificationToaster = () => {
  return (
    <Portal>
      <Toaster
        toaster={appointmentNotificationToaster}
        insetInline={{ mdDown: '4' }}
      >
        {(toast) => (
          <AppointmentNotificationToast
            toastId={toast.id}
            title={toast.title}
            description={toast.description}
            toastMeta={toast.meta}
          />
        )}
      </Toaster>
    </Portal>
  )
}

export default AppointmentNotificationToaster
