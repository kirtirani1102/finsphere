const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Counter", function () {
  let counter;

  beforeEach(async function () {
    const Counter = await ethers.getContractFactory("Counter");
    counter = await Counter.deploy();
    await counter.deployed();
  });

  it("should start with 0", async function () {
    expect(await counter.x()).to.equal(0);
  });

  it("should increment correctly", async function () {
    await counter.inc();
    expect(await counter.x()).to.equal(1);
  });

  it("should increment by any number", async function () {
    await counter.incBy(5);
    expect(await counter.x()).to.equal(5);
  });

  it("should revert on incBy(0)", async function () {
    await expect(counter.incBy(0)).to.be.reverted;
  });
});
