import React from 'react'

const AuthAnimals = ({ showPassword }) => {
  const imgClass = 'absolute inset-0 h-full w-full object-cover object-bottom'

  return (
    <div className="relative hidden lg:block">
      {/* password chhupa: animals dekhte hain */}
      <img src="/visible.jpeg" alt="" className={imgClass} />
      {/* password dikh raha: animals aankhein band */}
      <img
        src="/hide.jpeg"
        alt=""
        className={`${imgClass} transition-opacity duration-200 ${
          showPassword ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export default AuthAnimals
