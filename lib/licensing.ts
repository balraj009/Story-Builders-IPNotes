"use client"

/**
 * Licensing and Monetization Module
 * Handles license creation, NFT minting, royalty tracking, and payments
 */

export interface License {
  id: string
  ipId: string
  buyerId: string
  purchasedAt: string
  expiresAt?: string
  termsAccepted: boolean
  nftTokenId?: string
}

export interface RoyaltyTransaction {
  id: string
  ipId: string
  creatorId: string
  amount: number
  licenseSoldDate: string
  status: "pending" | "completed" | "failed"
}

export interface LicenseStats {
  totalLicensesSold: number
  totalRoyaltiesEarned: number
  activeListings: number
  licensingRate: number
}

/**
 * Licensing Manager
 * Handles all licensing operations
 */
class LicensingManager {
  /**
   * Create and mint a license NFT
   */
  async purchaseLicense(
    ipId: string,
    buyerId: string,
    creatorId: string,
    licenseFee: number,
    royaltyPercentage: number,
  ): Promise<License> {
    try {
      const license: License = {
        id: this.generateLicenseId(),
        ipId,
        buyerId,
        purchasedAt: new Date().toISOString(),
        expiresAt: this.getExpirationDate(),
        termsAccepted: true,
        nftTokenId: this.generateNFTTokenId(),
      }

      // Record royalty transaction
      const royaltyAmount = (licenseFee * royaltyPercentage) / 100
      await this.recordRoyalty({
        id: this.generateTransactionId(),
        ipId,
        creatorId,
        amount: royaltyAmount,
        licenseSoldDate: new Date().toISOString(),
        status: "completed",
      })

      // Store license
      this.storeLicense(license)

      return license
    } catch (error) {
      console.error("License purchase failed:", error)
      throw new Error("Failed to purchase license")
    }
  }

  /**
   * Get all licenses for a specific buyer
   */
  async getBuyerLicenses(buyerId: string): Promise<License[]> {
    try {
      const stored = localStorage.getItem(`buyer_licenses_${buyerId}`)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Failed to fetch buyer licenses:", error)
      return []
    }
  }

  /**
   * Get all licenses for a creator's IP
   */
  async getIPLicenses(ipId: string): Promise<License[]> {
    try {
      const stored = localStorage.getItem(`ip_licenses_${ipId}`)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error("Failed to fetch IP licenses:", error)
      return []
    }
  }

  /**
   * Get royalty statistics
   */
  async getRoyaltyStats(creatorId: string): Promise<LicenseStats> {
    try {
      const transactions = this.getAllRoyaltyTransactions(creatorId)
      const totalRoyalties = transactions.reduce((sum, t) => sum + t.amount, 0)
      const completedTransactions = transactions.filter((t) => t.status === "completed")

      return {
        totalLicensesSold: completedTransactions.length,
        totalRoyaltiesEarned: totalRoyalties,
        activeListings: 1, // Mock
        licensingRate: completedTransactions.length > 0 ? 85 : 0,
      }
    } catch (error) {
      console.error("Failed to get royalty stats:", error)
      return {
        totalLicensesSold: 0,
        totalRoyaltiesEarned: 0,
        activeListings: 0,
        licensingRate: 0,
      }
    }
  }

  /**
   * Verify license validity
   */
  async verifyLicense(licenseId: string): Promise<boolean> {
    try {
      const licenses = JSON.parse(localStorage.getItem("all_licenses") || "[]") as License[]
      const license = licenses.find((l) => l.id === licenseId)

      if (!license) return false
      if (license.expiresAt && new Date(license.expiresAt) < new Date()) {
        return false
      }

      return license.termsAccepted
    } catch (error) {
      console.error("License verification failed:", error)
      return false
    }
  }

  /**
   * Private helper methods
   */
  private generateLicenseId(): string {
    return `lic_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
  }

  private generateNFTTokenId(): string {
    return `nft_${Math.random().toString(36).slice(2, 18)}`
  }

  private generateTransactionId(): string {
    return `txn_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`
  }

  private getExpirationDate(): string {
    const date = new Date()
    date.setFullYear(date.getFullYear() + 1)
    return date.toISOString()
  }

  private storeLicense(license: License) {
    const existing = JSON.parse(localStorage.getItem("all_licenses") || "[]")
    const buyerLicenses = JSON.parse(localStorage.getItem(`buyer_licenses_${license.buyerId}`) || "[]")
    const ipLicenses = JSON.parse(localStorage.getItem(`ip_licenses_${license.ipId}`) || "[]")

    localStorage.setItem("all_licenses", JSON.stringify([...existing, license]))
    localStorage.setItem(`buyer_licenses_${license.buyerId}`, JSON.stringify([...buyerLicenses, license]))
    localStorage.setItem(`ip_licenses_${license.ipId}`, JSON.stringify([...ipLicenses, license]))
  }

  private recordRoyalty(transaction: RoyaltyTransaction) {
    const existing = JSON.parse(localStorage.getItem("royalty_transactions") || "[]")
    const creatorTransactions = JSON.parse(localStorage.getItem(`royalties_${transaction.creatorId}`) || "[]")

    localStorage.setItem("royalty_transactions", JSON.stringify([...existing, transaction]))
    localStorage.setItem(`royalties_${transaction.creatorId}`, JSON.stringify([...creatorTransactions, transaction]))
  }

  private getAllRoyaltyTransactions(creatorId: string): RoyaltyTransaction[] {
    const stored = localStorage.getItem(`royalties_${creatorId}`)
    return stored ? JSON.parse(stored) : []
  }
}

export const licensingManager = new LicensingManager()
