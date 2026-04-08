import { BackgroundTaskResult, getStatusAsync, registerTaskAsync } from 'expo-background-task'
import { defineTask, isTaskRegisteredAsync } from 'expo-task-manager'

const BACKGROUND_FETCH_TASK = 'expo-background-refresh'

function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


defineTask(BACKGROUND_FETCH_TASK, async () => {
    console.log('[Expo - BG Task] running background task')
    try {
        await wait(20000)
        console.log('[Expo - BG Task]  returning task result successfully')
        return BackgroundTaskResult.Success
    } catch (error) {
        console.log(`[Expo - BG Task]  error in background task: ${error}`)
        return BackgroundTaskResult.Failed
    }
})

export async function registerBackgroundFetchAsync() {
    const isRegistered = await isTaskRegisteredAsync(BACKGROUND_FETCH_TASK)
    if (!isRegistered) {
        await registerTaskAsync(BACKGROUND_FETCH_TASK, {
            minimumInterval: 15
        })
        console.log('[Expo - BG Task] Background Task was registered.')
    } else {
        console.log('[Expo - BG Task] Background Task is already registered.')
    }

    // This is flaky and might not represent the exact status
    const status = await getStatusAsync()
    console.log(`[Keet Frontend] Background fetch status: ${status}`)
}
