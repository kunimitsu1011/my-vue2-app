<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card>
          <v-card-title class="headline">ログイン</v-card-title>
          <v-card-text>
            <v-btn color="primary" @click="loginWithGoogle" block>
              Googleでログイン
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { auth, GoogleAuthProvider } from '../firebase'

export default {
  name: 'LoginPage',
  methods: {
    loginWithGoogle() {
      const provider = new GoogleAuthProvider()
      auth.signInWithPopup(provider)
        .then(result => {
          console.log('ログイン成功:', result.user.displayName)
          this.$router.push('/dashboard') // ログイン後の画面へ遷移
        })
        .catch(error => {
          console.error('ログイン失敗:', error)
        })
    }
  }
}
</script>

<style scoped>
.v-card {
  margin-top: 100px;
}
</style>