<script setup lang="ts">
import {
    onErrorCaptured,
    ref
} from 'vue';
import PivotTableBlock from '~blocks/PivotTableBlock.vue';

const errorMessage = ref<string>();
const refreshToken = ref<number>(1);

onErrorCaptured((error) => {
    errorMessage.value = error.message ?? 'Unknown error';
    return false;
});

function onClickTryAgain(): void {
    errorMessage.value = undefined;
    refreshToken.value = refreshToken.value++;
}

</script>

<template>
    <div class="min-h-screen text-gray-900 p-4 md:p-8">
        <div class="max-w-7xl mx-auto">
            <template v-if="errorMessage">
                <div class="flex flex-col items-center justify-center py-20 text-center">
                    <span class="text-red-500 text-5xl mb-4">⚠️</span>
                    <h2 class="text-xl font-semibold">
                        {{ errorMessage }}
                    </h2>
                    <button
                        class="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-full transition"
                        @click="onClickTryAgain"
                    >
                        Try again
                    </button>
                </div>
            </template>

            <Suspense v-else>
                <template #default>
                    <PivotTableBlock :key="refreshToken" />
                </template>

                <template #fallback>
                    <div class="flex flex-col gap-6">
                        <div class="w-full max-w-md h-12 bg-gray-200 animate-pulse rounded-xl" />
                        <div class="h-64 w-full bg-gray-200 animate-pulse rounded-2xl border border-gray-200" />
                    </div>
                </template>
            </Suspense>
        </div>
    </div>
</template>
