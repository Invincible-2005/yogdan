import NextAuth from 'next-auth'
import GitHubProvider from 'next-auth/providers/github'
import Payment from '@/models/Payment'
import User from '@/models/User'
import connectDb from '@/db/connectDB'
// import AppleProvider from 'next-auth/providers/apple'
// import FacebookProvider from 'next-auth/providers/facebook'
// import GoogleProvider from 'next-auth/providers/google'
// import EmailProvider from 'next-auth/providers/email'

const authoptions = NextAuth({
  providers: [
    // OAuth authentication providers...
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET
    })
  ],
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if (account.provider == "github") {
        //connect to the database
        await connectDb()
        const currentUser =await User.findOne({ email: email })
        if (!currentUser) {
          const newUser =await User.create({
            email: user.email,
            username: user.email.split("@")[0],
          })
        }
        return true
        //check if user already exisits
      }
    },
    async session({ session, user, token }) {
        const dbUser = await User.findOne({email: session.user.email})
        session.user.name = dbUser.username
        return session
  },
}
})

export const GET = authoptions;
export const POST = authoptions;