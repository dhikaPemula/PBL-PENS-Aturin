/**
 * Test cases untuk Google username formatting
 * Jalankan di browser console dengan: import('./testGoogleUsername.js')
 */

import { formatGoogleUsername, smartFormatGoogleUsername, generateUniqueUsername } from './userUtils.js';

// Test cases
const testCases = [
  // Case 1: Nama pendek (tidak perlu diubah)
  {
    input: 'John Doe',
    expected: 'John Doe',
    description: 'Short name should remain unchanged'
  },
  
  // Case 2: Nama panjang dengan spasi
  {
    input: 'Christopher Alexander Hamilton',
    expected: 'Christopher',
    description: 'Long name should use first name only'
  },
  
  // Case 3: Nama depan sangat panjang
  {
    input: 'Bartholomewverylongfirstname Smith',
    expected: 'Bartholomewverylong',
    description: 'Very long first name should be truncated to 20 chars'
  },
  
  // Case 4: Nama dengan karakter spesial
  {
    input: 'José María González',
    expected: 'José',
    description: 'Name with special characters'
  },
  
  // Case 5: Nama tunggal panjang
  {
    input: 'Supercalifragilisticexpialidocious',
    expected: 'Supercalifragilistic',
    description: 'Single very long name should be truncated'
  },
  
  // Case 6: Nama dengan whitespace berlebih
  {
    input: '  John   Doe  ',
    expected: 'John Doe',
    description: 'Extra whitespace should be cleaned'
  },
  
  // Case 7: Nama kosong
  {
    input: '',
    expected: 'User',
    description: 'Empty name should default to User'
  },
  
  // Case 8: Nama null/undefined
  {
    input: null,
    expected: 'User',
    description: 'Null name should default to User'
  },
  
  // Case 9: Nama dengan angka
  {
    input: 'John123 Doe456',
    expected: 'John123 Doe456',
    description: 'Name with numbers should remain unchanged if short'
  },
  
  // Case 10: Nama Indonesia panjang
  {
    input: 'Muhammad Abdullah Rahman Hakim',
    expected: 'Muhammad',
    description: 'Indonesian long name should use first name'
  }
];

// Test function
export function runGoogleUsernameTests() {
  
  let passed = 0;
  let failed = 0;
  
  testCases.forEach((testCase, index) => {
    try {
      const result = formatGoogleUsername(testCase.input);
      const success = result === testCase.expected;
      

    } catch (error) {
      failed++;
    }
  });
  
  return {
    passed,
    failed,
    total: testCases.length,
    successRate: Math.round((passed / testCases.length) * 100)
  };
}

// Test smart formatting
export function testSmartFormatting() {
  
  const smartTestCases = [
    {
      input: 'Christopher Alexander Hamilton',
      expected: 'Christopher H.',
      description: 'Should use first name + last initial'
    },
    {
      input: 'Very Long First Name Smith',
      expected: 'Very Long First N...',
      description: 'Should truncate with ellipsis if too long'
    }
  ];
  
  smartTestCases.forEach((testCase, index) => {
    const result = smartFormatGoogleUsername(testCase.input);
  });
}

// Test dengan email fallback
export function testWithEmail() {
  
  const emailTests = [
    {
      name: 'Supercalifragilisticexpialidociousverylongname',
      email: 'john.doe@gmail.com',
      description: 'Very long name should fallback to email prefix'
    },
    {
      name: 'Short Name',
      email: 'verylongemailprefix@gmail.com',
      description: 'Short name should be used as-is'
    }
  ];
  
  emailTests.forEach((test, index) => {
    const result = generateUniqueUsername(test.name, test.email);
  });
}

// Export untuk dijalankan di console
if (typeof window !== 'undefined') {
  window.testGoogleUsername = {
    run: runGoogleUsernameTests,
    smart: testSmartFormatting,
    email: testWithEmail,
    all: () => {
      runGoogleUsernameTests();
      testSmartFormatting();
      testWithEmail();
    }
  };
  
}