import { execSync } from 'child_process';

async function main() {
    console.log("Seeding all phases of Chapter 10: Trigonometry Basics...");
    
    try {
        console.log("--- Running Phase 1 ---");
        execSync('npx tsx scripts/seed_ch10_trigonometry_p1.ts', { stdio: 'inherit' });
        
        console.log("--- Running Phase 2 ---");
        execSync('npx tsx scripts/seed_ch10_trigonometry_p2.ts', { stdio: 'inherit' });
        
        console.log("--- Running Phase 3 ---");
        execSync('npx tsx scripts/seed_ch10_trigonometry_p3.ts', { stdio: 'inherit' });
        
        console.log("All phases seeded successfully!");
    } catch (e) {
        console.error("Error during seeding:", e);
        process.exit(1);
    }
}

main();
