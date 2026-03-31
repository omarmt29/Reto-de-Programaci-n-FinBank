import { Text } from '@/components/ui/text';
import { getAccountCardClass } from '@/constants/theme';
import { Account } from '@/data/types';
import { AccountTypeIcon, accountTypeLabel } from '@/helpers/helpers';
import React from 'react';
import { Box } from '../box';

export default function BankCard({account, extendable = false, iconsize = 45 }: {account : Account, extendable?: boolean, iconsize?: number}) {
  return (
    <Box
        key={account.id}
        className={`${getAccountCardClass(account.type)} flex-row items-stretch gap-3 max-h-[140px]`}>
        <Box className="justify-center me-3">
            <AccountTypeIcon type={account.type} color="#ffffff" size={iconsize} />
        </Box>
        <Box className={`${extendable === true ? 'min-w-0 flex-1 w-full justify-center flex-col gap-5' : 'w-full'}`}>
            <Box className="flex flex-row flex-wrap justify-between w-full mb-0">
                <Text size="sm" bold className="text-white/90 ">
                {accountTypeLabel(account.type)}
                </Text>
                    <Text size="xs" className="text-white bg-white/20 rounded-full px-2 py-1">
                        {account.type}
                    </Text>
            </Box>
            <Box className={`${extendable === true ? 'mb-5' : 'mb-0'}`}>
                <Text size="3xl" className="tabular-nums text-white">
                    {account.currency}$ {Math.round(account.balance).toLocaleString('es-ES')}
                </Text>
            </Box>
            {extendable === true ? 
                <Box className="flex flex-row flex-wrap gap-x-4 gap-y-1 border-t mb-6 border-white/20 pt-2">
                    <Text size="xs" className="text-white/75">
                    Moneda · {account.currency}
                    </Text>
                    <Text size="xs" className="text-white/75">
                    Ref. · {account.id}
                    </Text>
                    <Text size="xs" className="text-white/75">
                    Titular · {account.ownerId}
                    </Text>
                </Box>
            : null}
    
        </Box>
    </Box>
  )
}