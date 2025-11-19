"use client"
import clsx from "clsx"
import type React from "react"
import { useState, useRef, useEffect } from "react"
import { InvestmentModal } from "../investment-modal"

const Loading = () => (
  <div className="flex items-center gap-2">
    <div className="w-4 h-4 rounded-full border border-[currentColor] !border-t-[transparent] animate-spin" />
  </div>
)

type InputForm = {
  formAction?: (data: FormData) => Promise<{ success: true } | { success: false; error: string }>
  buttonCopy: {
    success: string
    idle: string
    loading: string
  }
}

type State = "idle" | "loading" | "success" | "error"

const STATES: Record<State, State> = {
  idle: "idle",
  loading: "loading",
  success: "success",
  error: "error",
}

type UserType = "job-seeker" | "hr-expert" | "recruiter" | ""

export function InputForm({ formAction, buttonCopy }: InputForm) {
  const [state, setState] = useState<State>(STATES.idle)
  const [error, setError] = useState<string>()
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [organization, setOrganization] = useState("")
  const [showInvestmentModal, setShowInvestmentModal] = useState(false)
  const errorTimeout = useRef<NodeJS.Timeout | null>(null)

  // Auto-reset success state back to idle after 2 seconds
  useEffect(() => {
    if (state === STATES.success) {
      const resetTimeout = setTimeout(() => {
        setState(STATES.idle)
      }, 2000)

      return () => clearTimeout(resetTimeout)
    }
  }, [state])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formEl = e.currentTarget
    if (state === STATES.success || state === STATES.loading) return
    if (errorTimeout.current) {
      clearTimeout(errorTimeout.current)
      setError(undefined)
      setState(STATES.idle)
    }

    // Show investment modal instead of sending to API
    setShowInvestmentModal(true)
  }

  const handlePaymentComplete = () => {
    setState(STATES.success)
    // Reset form after successful payment
    setEmail("")
    setPhone("")
    setOrganization("")
  }
  const isSubmitted = state === "success"
  const inputDisabled = state === "loading"


  return (
    <>
      <form className="flex flex-col gap-3 sm:gap-4 w-full relative" onSubmit={handleSubmit}>
      {/* Email Input */}
      <div className="flex items-center justify-between gap-2 relative">
        <input
          name="email"
          type="email"
          placeholder="Enter your email"
          required
          value={email}
          className={clsx(
            "flex-1 text-xs sm:text-sm pl-3 sm:pl-4 pr-3 sm:pr-4 py-2 h-10 sm:h-11 bg-gray-11/5 cursor-text rounded-full text-gray-12 placeholder:text-gray-9 border border-gray-11/10",
          )}
          disabled={inputDisabled}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          data-1p-ignore
          data-lpignore
          autoFocus
        />
      </div>
      
      {/* Phone Input */}
      <div className="flex items-center justify-between gap-2 relative">
        <input
          name="phone"
          type="tel"
          placeholder="Enter your phone number"
          required
          value={phone}
          className={clsx(
            "flex-1 text-xs sm:text-sm pl-3 sm:pl-4 pr-3 sm:pr-4 py-2 h-10 sm:h-11 bg-gray-11/5 cursor-text rounded-full text-gray-12 placeholder:text-gray-9 border border-gray-11/10",
          )}
          disabled={inputDisabled}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
          data-1p-ignore
          data-lpignore
        />
      </div>

      {/* Organization Input */}
      <div className="flex items-center justify-between gap-2 relative">
        <input
          name="organization"
          type="text"
          placeholder="Enter Your Organisation"
          value={organization}
          className={clsx(
            "flex-1 text-xs sm:text-sm pl-3 sm:pl-4 pr-3 sm:pr-4 py-2 h-10 sm:h-11 bg-gray-11/5 cursor-text rounded-full text-gray-12 placeholder:text-gray-9 border border-gray-11/10",
          )}
          disabled={inputDisabled}
          onChange={(e) => setOrganization(e.target.value)}
          autoComplete="organization"
          data-1p-ignore
          data-lpignore
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={inputDisabled || !email || !phone || !organization}
        className={clsx(
          "w-full h-10 sm:h-12 px-4 sm:px-6 bg-gray-12 text-gray-1 text-xs sm:text-sm rounded-full font-medium flex gap-2 items-center justify-center transition-all duration-200",
          "hover:shadow-md hover:scale-[1.01] active:scale-[0.98]",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100",
          {
            "bg-gray-12 text-gray-2": state === "loading",
          }
        )}
      >
        {state === "loading" ? (
          <>
            {buttonCopy.loading}
            <Loading />
          </>
        ) : isSubmitted ? (
          buttonCopy.success
        ) : (
          buttonCopy.idle
        )}
      </button>
      
      <div className="w-full h-2" />
      {error && <p className="absolute text-xs text-[#ff0000] top-full -translate-y-1/2 px-2">{error}</p>}
    </form>

    {/* Investment Modal */}
      <InvestmentModal
        isOpen={showInvestmentModal}
        onClose={() => setShowInvestmentModal(false)}
        onPaymentComplete={handlePaymentComplete}
      />
    </>
  )
}
