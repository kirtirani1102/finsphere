import { configureChains, createClient } from 'wagmi';
import { jsonRpcProvider } from '@wagmi/core/providers/jsonRpc';

export const { provider, chains } = configureChains(
  [
    {
      id: 31337,
      name: 'localhost',
      network: 'localhost',
      rpcUrls: { default: 'http://127.0.0.1:8545' },
    },
  ],
  [jsonRpcProvider({ rpc: () => ({ http: 'http://127.0.0.1:8545' }) })]
);

export const wagmiClient = createClient({
  autoConnect: true,
  provider,
});
