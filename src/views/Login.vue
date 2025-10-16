<script setup lang="ts">
import { useNotificationWithDefaults } from '@/lib/composable';
import { useStorage } from '@vueuse/core';
import type { FormValidationError } from 'naive-ui';
import type { RowData } from 'naive-ui/es/data-table/src/interface';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { EyeOutline, EyeOffOutline } from '@vicons/ionicons5'
import { Info24Regular } from "@vicons/fluent";
import { useAuthStore } from '@/stores/app-auth';

const formValue = ref({
  username: '',
  password: '',
  rememberMe: false,
})
const rules = {
  username: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请输入账号'
  },
  password: {
    required: true,
    trigger: ['blur', 'input'],
    message: '请输入密码'
  },
}
const formRef = ref()
const router = useRouter()
const authStore = useAuthStore()
const usernameInputRef = ref()
const passwordInputRef = ref()
const submitting = ref(false)
const showPassword = ref(false)
const { notifyError, notifySuccess } = useNotificationWithDefaults()

onMounted(() => {
  usernameInputRef.value?.focus()
})

const handleUsernameEnter = () => {
  passwordInputRef.value?.focus()
}

const handlePasswordEnter = (e: KeyboardEvent) => {
  e.preventDefault()
  handleConfirm(e)
}

const handleReset = () => {
  formValue.value = {
    username: '',
    password: '',
    rememberMe: false,
  }
  formRef.value?.restoreValidation()
}

const handleConfirm = (e?: MouseEvent | KeyboardEvent) => {
  e?.preventDefault()
  formRef.value?.validate((errors: Array<FormValidationError>) => {
    if (!errors) {
      submitting.value = true
      authStore.loginAsync(formValue.value)
        .then((res) => {
          notifySuccess({
            content: '登录成功',
          })
          router.replace({ path: '/' })
        }).catch((err: string) => {
          notifyError({
            content: err,
          })
        }).finally(() => submitting.value = false)
    }
  })
}


const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

</script>

<template>
  <NFlex
    class="min-h-screen"
    align="center"
    justify="center"
  >
    <div class="shadow-md border p-8 mx-5 min-w-md max-w-lg">
      <NH2 class="text-xl !font-bold mb-0">
        天派未来工厂平板操作系统
      </NH2>
      <NForm
        ref="formRef"
        :model="formValue"
        :rules="rules"
        size="medium"
        label-placement="top"
      >
        <NFormItem
          label="账号"
          path="username"
        >
          <NInput
            ref="usernameInputRef"
            v-model:value="formValue.username"
            placeholder="请输入账号"
            @keyup.enter="handleUsernameEnter"
          />
        </NFormItem>
        <NFormItem
          label="密码"
          path="password"
        >
          <NInput
            ref="passwordInputRef"
            v-model:value="formValue.password"
            placeholder="请输入密码"
            :type="showPassword ? 'text' : 'password'"
            @keyup.enter="handlePasswordEnter"
          >
            <template #suffix>
              <NButton
                text
                type="primary"
                @click="togglePasswordVisibility"
              >
                <template #icon>
                  <NIcon>
                    <EyeOffOutline v-if="!showPassword" />
                    <EyeOutline v-else />
                  </NIcon>
                </template>
              </NButton>
            </template>
          </NInput>
        </NFormItem>
        <NFormItem :show-label="false">
          <n-checkbox v-model:checked="formValue.rememberMe">
            十五天免登录
          </n-checkbox>
          <div class="ml-auto text-primary-600 hover:text-primary-400 transition-all">
            <NTooltip trigger="hover">
              <template #trigger>
                <NFlex
                  align="center"
                  size="small"
                >
                  忘记密码
                  <NIcon>
                    <Info24Regular />
                  </NIcon>
                </NFlex>
              </template>
              请联系管理员重置密码
            </NTooltip>
          </div>
        </NFormItem>
        <NFormItem :show-label="false">
          <NFlex size="small">
            <NButton
              type="primary"
              :loading="submitting"
              @click="handleConfirm"
            >
              确认
            </NButton>
            <NButton
              type="default"
              class="ml-3"
              @click="handleReset"
            >
              重置
            </NButton>
          </NFlex>
        </NFormItem>
      </NForm>
    </div>
  </NFlex>
</template>
