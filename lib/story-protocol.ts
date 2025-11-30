"use client"

/**
 * Story Protocol Integration Module
 * Handles IP asset registration on Story Protocol blockchain
 */

export interface IPRegistrationData {
  ipName: string
  description: string
  contentHash: string
  metadataLink: string
  creator: string
}

export interface LicenseTerms {
  commercialUse: boolean
  remixAllowed: boolean
  royaltyPercentage: number
  licensingFee: number
}

export interface RegisteredIP {
  ipId: string
  ipName: string
  status: "registered" | "pending" | "failed"
  transactionHash?: string
  blockNumber?: number
  registeredAt: string
}

/**
 * Mock Story Protocol Client
 * In production, integrate with @story-protocol/core-sdk
 */
class StoryProtocolClient {
  private apiKey: string
  private chainId: number

  constructor(apiKey?: string, chainId = 11155111) {
    // Sepolia testnet by default
    this.apiKey = apiKey || process.env.NEXT_PUBLIC_STORY_PROTOCOL_KEY || ""
    this.chainId = chainId
  }

  /**
   * Register content as an IP asset on Story Protocol
   */
  async registerIP(data: IPRegistrationData, licenseTerms?: LicenseTerms): Promise<RegisteredIP> {
    try {
      // Validate inputs
      if (!data.ipName || !data.contentHash || !data.creator) {
        throw new Error("Missing required fields for IP registration")
      }

      // Generate IP ID (in production, returned by Story Protocol)
      const ipId = this.generateIPId()

      // Mock API call to Story Protocol
      // In production: await storyClient.registerIP(data)
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const registered: RegisteredIP = {
        ipId,
        ipName: data.ipName,
        status: "registered",
        transactionHash: `0x${Math.random().toString(16).slice(2)}`,
        blockNumber: Math.floor(Math.random() * 10000000),
        registeredAt: new Date().toISOString(),
      }

      // Store registration data
      this.storeIPRegistration(registered, data, licenseTerms)

      return registered
    } catch (error) {
      console.error("IP registration failed:", error)
      throw new Error("Failed to register IP on Story Protocol")
    }
  }

  /**
   * Create a license for registered IP
   */
  async createLicense(ipId: string, licenseTerms: LicenseTerms): Promise<{ licenseId: string; licenseHash: string }> {
    try {
      const licenseId = this.generateLicenseId()
      const licenseHash = `0x${Math.random().toString(16).slice(2)}`

      await new Promise((resolve) => setTimeout(resolve, 1000))

      return { licenseId, licenseHash }
    } catch (error) {
      console.error("License creation failed:", error)
      throw new Error("Failed to create license")
    }
  }

  /**
   * Get IP details from Story Protocol
   */
  async getIP(ipId: string): Promise<RegisteredIP | null> {
    try {
      const stored = localStorage.getItem(`ip_${ipId}`)
      if (stored) {
        return JSON.parse(stored)
      }
      return null
    } catch (error) {
      console.error("Failed to fetch IP:", error)
      return null
    }
  }

  /**
   * Verify IP ownership
   */
  async verifyOwnership(ipId: string, address: string): Promise<boolean> {
    try {
      const ip = await this.getIP(ipId)
      if (!ip) return false

      const stored = localStorage.getItem(`ip_data_${ipId}`)
      if (stored) {
        const data = JSON.parse(stored)
        return data.creator.toLowerCase() === address.toLowerCase()
      }
      return false
    } catch (error) {
      console.error("Verification failed:", error)
      return false
    }
  }

  /**
   * Generate unique IP ID
   */
  private generateIPId(): string {
    return `ip_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
  }

  /**
   * Generate unique license ID
   */
  private generateLicenseId(): string {
    return `lic_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
  }

  /**
   * Store IP registration locally (mock database)
   */
  private storeIPRegistration(registered: RegisteredIP, data: IPRegistrationData, licenseTerms?: LicenseTerms) {
    localStorage.setItem(`ip_${registered.ipId}`, JSON.stringify(registered))
    localStorage.setItem(
      `ip_data_${registered.ipId}`,
      JSON.stringify({
        ...data,
        licenseTerms,
      }),
    )
  }
}

// Export singleton instance
export const storyProtocol = new StoryProtocolClient()

/**
 * Generate content hash for blockchain registration
 */
export function generateContentHash(content: string): string {
  // Simple hash simulation - in production, use proper hashing
  let hash = 0
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32bit integer
  }
  return `0x${Math.abs(hash).toString(16).padStart(64, "0")}`
}

/**
 * Calculate royalty amount
 */
export function calculateRoyalties(licenseFee: number, royaltyPercentage: number): number {
  return (licenseFee * royaltyPercentage) / 100
}
